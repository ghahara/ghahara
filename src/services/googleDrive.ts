import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { MaterialItem } from '../types/material';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export const DRIVE_SCOPES = ['https://www.googleapis.com/auth/drive.file'];
const DRIVE_SYNC_FILENAME = 'poppo_mus_ghahara_materi.json';
export const TARGET_DRIVE_ACCOUNT = 'ghahara@gmail.com';

const provider = new GoogleAuthProvider();
DRIVE_SCOPES.forEach((scope) => provider.addScope(scope));
provider.setCustomParameters({
  login_hint: TARGET_DRIVE_ACCOUNT,
  prompt: 'select_account',
});

let isSigningIn = false;
// Cache the access token strictly in memory (never in localStorage or sessionStorage)
let cachedAccessToken: string | null = null;

export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: (user: User | null) => void
) => {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        onAuthSuccess?.(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        onAuthFailure?.(user);
      }
    } else {
      cachedAccessToken = null;
      onAuthFailure?.(null);
    }
  });
};

export const googleSignIn = async (): Promise<{
  user: User;
  accessToken: string;
} | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Gagal mendapatkan akses Google Drive dari akun Anda.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
};

export const getAccessToken = (): string | null => cachedAccessToken;

export const logoutGoogle = async (): Promise<void> => {
  await auth.signOut();
  cachedAccessToken = null;
};

interface DriveFileRecord {
  id: string;
  name: string;
  modifiedTime?: string;
}

async function findSyncFile(accessToken: string): Promise<DriveFileRecord | null> {
  const query = encodeURIComponent(
    `name = '${DRIVE_SYNC_FILENAME}' and trashed = false`
  );
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name,modifiedTime)&spaces=drive`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );
  if (!res.ok) {
    throw new Error(`Google Drive error (${res.status}): gagal mencari file materi.`);
  }
  const data = (await res.json()) as { files?: DriveFileRecord[] };
  return data.files && data.files.length > 0 ? data.files[0] : null;
}

export async function loadMaterialsFromDrive(
  accessToken: string
): Promise<{ materials: MaterialItem[] | null; fileId: string | null; modifiedTime?: string }> {
  const existingFile = await findSyncFile(accessToken);
  if (!existingFile) {
    return { materials: null, fileId: null };
  }

  const contentRes = await fetch(
    `https://www.googleapis.com/drive/v3/files/${existingFile.id}?alt=media`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!contentRes.ok) {
    throw new Error(`Google Drive error (${contentRes.status}): gagal membaca isi file.`);
  }

  const parsed = await contentRes.json();
  if (Array.isArray(parsed)) {
    return {
      materials: parsed as MaterialItem[],
      fileId: existingFile.id,
      modifiedTime: existingFile.modifiedTime,
    };
  }
  if (parsed && Array.isArray(parsed.materials)) {
    return {
      materials: parsed.materials as MaterialItem[],
      fileId: existingFile.id,
      modifiedTime: existingFile.modifiedTime,
    };
  }

  return { materials: null, fileId: existingFile.id, modifiedTime: existingFile.modifiedTime };
}

export async function saveMaterialsToDrive(
  accessToken: string,
  materials: MaterialItem[]
): Promise<{ fileId: string; syncedAt: string }> {
  const existingFile = await findSyncFile(accessToken);
  const payload = JSON.stringify(
    {
      app: 'Poppo Mus Ghahara',
      account: TARGET_DRIVE_ACCOUNT,
      syncedAt: new Date().toISOString(),
      materials,
    },
    null,
    2
  );

  const boundary = 'poppo_mus_ghahara_drive_boundary';
  const metadata = {
    name: DRIVE_SYNC_FILENAME,
    mimeType: 'application/json',
  };

  const multipartBody =
    `--${boundary}\r\n` +
    `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${JSON.stringify(metadata)}\r\n` +
    `--${boundary}\r\n` +
    `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${payload}\r\n` +
    `--${boundary}--`;

  const url = existingFile
    ? `https://www.googleapis.com/upload/drive/v3/files/${existingFile.id}?uploadType=multipart`
    : `https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart`;

  const res = await fetch(url, {
    method: existingFile ? 'PATCH' : 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': `multipart/related; boundary=${boundary}`,
    },
    body: multipartBody,
  });

  if (!res.ok) {
    throw new Error(`Google Drive error (${res.status}): gagal menyimpan materi ke Drive.`);
  }

  const saved = (await res.json()) as { id: string };
  return {
    fileId: saved.id,
    syncedAt: new Date().toISOString(),
  };
}
