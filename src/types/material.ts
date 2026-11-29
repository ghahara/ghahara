export type DocFormat = 'PDF' | 'DOC';

export interface MaterialItem {
  id: string;
  kelas: string;
  mataPelajaran: string;
  bab: string;
  judul: string;
  isiMateri: string;
  ringkasan: string;
  htmlMediaUrl: string;
  videoUrl: string;
  docFormat: DocFormat;
  docUrl: string;
  contohSoalCatatan: string;
  updatedAt: string;
}

export interface MaterialFormValues {
  kelas: string;
  mataPelajaran: string;
  bab: string;
  judul: string;
  isiMateri: string;
  ringkasan: string;
  htmlMediaUrl: string;
  videoUrl: string;
  docFormat: DocFormat;
  docUrl: string;
  contohSoalCatatan: string;
}

export type DriveSyncStatus =
  | 'disconnected'
  | 'syncing'
  | 'synced'
  | 'error';

/**
 * Memastikan URL dapat langsung diklik menuju situs eksternal tanpa harus disalin terlebih dahulu.
 */
export function normalizeExternalUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function getUrlHostname(rawUrl: string): string {
  const normalized = normalizeExternalUrl(rawUrl);
  if (!normalized) return '';
  try {
    const parsed = new URL(normalized);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return normalized;
  }
}

export function extractYouTubeEmbedUrl(rawUrl: string): string | null {
  const normalized = normalizeExternalUrl(rawUrl);
  if (!normalized) return null;
  try {
    const url = new URL(normalized);
    if (url.hostname.includes('youtube.com')) {
      const v = url.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (url.pathname.startsWith('/embed/')) return normalized;
    }
    if (url.hostname === 'youtu.be') {
      const id = url.pathname.replace('/', '').trim();
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    return null;
  } catch {
    return null;
  }
}
