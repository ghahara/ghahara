import { useState } from 'react';
import { Cloud, CloudOff, RefreshCw, UploadCloud } from 'lucide-react';
import { User } from 'firebase/auth';
import { DriveSyncStatus } from '../types/material';
import { TARGET_DRIVE_ACCOUNT } from '../services/googleDrive';

interface DashboardHeroProps {
  totalMateri: number;
  totalMapel: number;
  totalBab: number;
  totalKelas: number;
  driveUser: User | null;
  needsDriveAuth: boolean;
  driveStatus: DriveSyncStatus;
  lastSyncedAt: string | null;
  driveError: string | null;
  isLoggingIn: boolean;
  onGoogleLogin: () => void;
  onGoogleLogout: () => void;
  onManualSyncToDrive: () => void;
  onOpenCurriculumMenu: () => void;
}

export function DashboardHero({
  totalMateri,
  totalMapel,
  totalBab,
  totalKelas,
  driveUser,
  needsDriveAuth,
  driveStatus,
  lastSyncedAt,
  driveError,
  isLoggingIn,
  onGoogleLogin,
  onGoogleLogout,
  onManualSyncToDrive,
  onOpenCurriculumMenu,
}: DashboardHeroProps) {
  const [crestError, setCrestError] = useState(false);
  const [bannerError, setBannerError] = useState(false);

  return (
    <section
      id="beranda"
      aria-label="Dashboard Poppo Mus Ghahara"
      className="space-y-6"
    >
      {/* Main Hero Split Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0D1424]/95 shadow-sm items-stretch">
        {/* Left: Bleach Academy Identity & Google Drive Sync */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-4">
              {!crestError ? (
                <img
                  src="/src/assets/images/bleach_academy_crest_1795930864109.jpg"
                  alt="Lambang Akademi Poppo Mus Ghahara"
                  referrerPolicy="no-referrer"
                  onError={() => setCrestError(true)}
                  className="h-14 w-14 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                />
              ) : (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-rose-600 font-display text-xl font-bold text-white">
                  PM
                </div>
              )}
              <div className="min-w-0">
                <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  Portal Pembelajaran Sekolah · Tema Soul Society
                </p>
                <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white text-balance">
                  Poppo Mus Ghahara
                </h1>
              </div>
            </div>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
              Pusat materi pembelajaran terstruktur dari Kelas, Mata Pelajaran,
              Bab, hingga Materi lengkap dengan Media Pembelajaran Interaktif,
              video, serta latihan soal DOC dan PDF.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenCurriculumMenu}
                className="rounded-xl bg-slate-900 dark:bg-white px-4 py-2.5 text-sm font-semibold text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
              >
                Jelajahi Menu Kurikulum
              </button>
              <a
                href="#daftar-materi"
                className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                Lihat Daftar Materi
              </a>
            </div>
          </div>

          {/* Google Drive Persistence Panel (ghahara@gmail.com) */}
          <div
            id="sinkronisasi-drive"
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/70 p-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                  {needsDriveAuth ? (
                    <CloudOff className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  ) : (
                    <Cloud className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                  )}
                  <span>Penyimpanan Google Drive ({TARGET_DRIVE_ACCOUNT})</span>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  {needsDriveAuth
                    ? 'Perubahan tersimpan otomatis di browser. Masuk dengan Google untuk sinkronisasi langsung ke Google Drive.'
                    : `Terhubung sebagai ${driveUser?.email ?? TARGET_DRIVE_ACCOUNT}${
                        lastSyncedAt
                          ? ` · Sinkron terakhir ${new Date(lastSyncedAt).toLocaleTimeString('id-ID', {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}`
                          : ''
                      }`}
                </p>
                {driveError && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                    {driveError}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {needsDriveAuth ? (
                  <button
                    type="button"
                    onClick={onGoogleLogin}
                    disabled={isLoggingIn}
                    className="gsi-material-button"
                  >
                    <div className="gsi-material-button-state" />
                    <div className="gsi-material-button-content-wrapper">
                      <div className="gsi-material-button-icon">
                        <svg
                          version="1.1"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 48 48"
                          style={{ display: 'block' }}
                        >
                          <path
                            fill="#EA4335"
                            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                          />
                          <path
                            fill="#4285F4"
                            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                          />
                          <path
                            fill="#34A853"
                            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                          />
                          <path fill="none" d="M0 0h48v48H0z" />
                        </svg>
                      </div>
                      <span className="gsi-material-button-contents">
                        {isLoggingIn ? 'Menghubungkan...' : 'Sign in with Google'}
                      </span>
                    </div>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={onManualSyncToDrive}
                      disabled={driveStatus === 'syncing'}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-60 transition-colors whitespace-nowrap"
                    >
                      {driveStatus === 'syncing' ? (
                        <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <UploadCloud className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {driveStatus === 'syncing' ? 'Menyimpan...' : 'Simpan ke Drive'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={onGoogleLogout}
                      className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                    >
                      Putuskan
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Bleach Dojo Study Hall Visual */}
        <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full bg-slate-900">
          {!bannerError ? (
            <img
              src="/src/assets/images/bleach_banner_library_1795930865039.jpg"
              alt="Ruang belajar tradisional bertema anime Bleach"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-slate-800 via-slate-900 to-rose-950" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex flex-col justify-end p-6">
            <p className="text-xs font-medium text-sky-300">
              Arsip Akademi Shinigami
            </p>
            <p className="mt-1 font-display text-lg font-bold text-white">
              Belajar Terstruktur, Media Interaktif Siap Klik
            </p>
            <p className="mt-1 text-xs text-slate-300">
              Materi tersimpan otomatis di browser dan siap disinkronkan ke Google Drive.
            </p>
          </div>
        </div>
      </div>

      {/* 4-Column Curriculum Summary Strip below Hero Split */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0D1424]/95 p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Total Materi
          </p>
          <p className="mt-1 font-mono-tabular text-2xl font-bold text-slate-900 dark:text-white">
            {totalMateri}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0D1424]/95 p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Mata Pelajaran
          </p>
          <p className="mt-1 font-mono-tabular text-2xl font-bold text-slate-900 dark:text-white">
            {totalMapel}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0D1424]/95 p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Topik / Bab
          </p>
          <p className="mt-1 font-mono-tabular text-2xl font-bold text-slate-900 dark:text-white">
            {totalBab}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0D1424]/95 p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Jenjang Kelas
          </p>
          <p className="mt-1 font-mono-tabular text-2xl font-bold text-slate-900 dark:text-white">
            {totalKelas}
          </p>
        </div>
      </div>
    </section>
  );
}
