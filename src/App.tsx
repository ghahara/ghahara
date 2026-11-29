import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Lock,
  Menu,
  Moon,
  Plus,
  RotateCcw,
  Search,
  Sun,
  Unlock,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { DEFAULT_MATERIALS } from './data/defaultMaterials';
import {
  DriveSyncStatus,
  MaterialFormValues,
  MaterialItem,
} from './types/material';
import {
  getAccessToken,
  googleSignIn,
  initAuth,
  loadMaterialsFromDrive,
  logoutGoogle,
  saveMaterialsToDrive,
} from './services/googleDrive';
import { BleachBackdrop } from './components/BleachBackdrop';
import { HierarchyDrawer } from './components/HierarchyDrawer';
import { DashboardHero } from './components/DashboardHero';
import { MaterialList } from './components/MaterialList';
import { MaterialDetailView } from './components/MaterialDetailView';
import { MaterialFormModal } from './components/MaterialFormModal';
import { PasswordModal } from './components/PasswordModal';
import { ConfirmModal } from './components/ConfirmModal';

const STORAGE_KEY = 'poppo_mus_ghahara_materials_v1';
const THEME_STORAGE_KEY = 'poppo_mus_ghahara_theme_v1';

type PendingConfirm =
  | { type: 'delete'; material: MaterialItem }
  | { type: 'reset' }
  | { type: 'sync-drive' }
  | null;

type PendingPasswordAction =
  | { type: 'add' }
  | { type: 'edit'; material: MaterialItem }
  | null;

export default function App() {
  // Theme state (default dark for Bleach Soul Society aesthetic)
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage quota errors
    }
  }, [isDark]);

  // Materials state with automatic browser persistence
  const [materials, setMaterials] = useState<MaterialItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed as MaterialItem[];
      }
    } catch {
      // Fallback to defaults if localStorage is invalid
    }
    return DEFAULT_MATERIALS;
  });

  // Save to browser automatically on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(materials));
    } catch {
      // Ignore storage quota errors
    }
  }, [materials]);

  // Navigation & filter states
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedMaterialId, setSelectedMaterialId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterKelas, setFilterKelas] = useState('Semua');
  const [filterMapel, setFilterMapel] = useState('Semua');

  // Password gate (271524) & modals
  const [isGuruUnlocked, setIsGuruUnlocked] = useState(false);
  const [pendingPasswordAction, setPendingPasswordAction] =
    useState<PendingPasswordAction>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<MaterialItem | null>(
    null
  );
  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirm>(null);

  // Google Drive integration state
  const [driveUser, setDriveUser] = useState<User | null>(null);
  const [needsDriveAuth, setNeedsDriveAuth] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [driveStatus, setDriveStatus] = useState<DriveSyncStatus>('disconnected');
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [driveError, setDriveError] = useState<string | null>(null);

  const syncToDriveSilently = useCallback(async (nextMaterials: MaterialItem[]) => {
    const token = getAccessToken();
    if (!token) return;
    setDriveStatus('syncing');
    setDriveError(null);
    try {
      const result = await saveMaterialsToDrive(token, nextMaterials);
      setLastSyncedAt(result.syncedAt);
      setDriveStatus('synced');
    } catch (err) {
      setDriveStatus('error');
      setDriveError(
        err instanceof Error
          ? err.message
          : 'Gagal menyinkronkan ke Google Drive.'
      );
    }
  }, []);

  useEffect(() => {
    const unsubscribe = initAuth(
      (user) => {
        setDriveUser(user);
        setNeedsDriveAuth(false);
        setDriveStatus('synced');
      },
      (user) => {
        setDriveUser(user);
        setNeedsDriveAuth(true);
        setDriveStatus('disconnected');
      }
    );
    return () => unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    setIsLoggingIn(true);
    setDriveError(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setDriveUser(result.user);
        setNeedsDriveAuth(false);
        setDriveStatus('syncing');

        const driveData = await loadMaterialsFromDrive(result.accessToken);
        if (driveData.materials && driveData.materials.length > 0) {
          setMaterials(driveData.materials);
          setLastSyncedAt(driveData.modifiedTime ?? new Date().toISOString());
          setDriveStatus('synced');
        } else {
          // Initialize Drive file with current browser materials
          const saved = await saveMaterialsToDrive(
            result.accessToken,
            materials
          );
          setLastSyncedAt(saved.syncedAt);
          setDriveStatus('synced');
        }
      }
    } catch (err) {
      setDriveStatus('error');
      setDriveError(
        err instanceof Error
          ? err.message
          : 'Gagal masuk dengan akun Google.'
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGoogleLogout = async () => {
    await logoutGoogle();
    setDriveUser(null);
    setNeedsDriveAuth(true);
    setDriveStatus('disconnected');
    setDriveError(null);
  };

  // Derived curriculum lists & counts
  const kelasOptions = useMemo(() => {
    const set = new Set(materials.map((m) => m.kelas).filter(Boolean));
    return ['Semua', ...Array.from(set).sort()];
  }, [materials]);

  const mapelOptions = useMemo(() => {
    const set = new Set(materials.map((m) => m.mataPelajaran).filter(Boolean));
    return ['Semua', ...Array.from(set).sort()];
  }, [materials]);

  const babCount = useMemo(() => {
    const set = new Set(
      materials.map((m) => `${m.kelas}::${m.mataPelajaran}::${m.bab}`)
    );
    return set.size;
  }, [materials]);

  const filteredMaterials = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return materials.filter((item) => {
      if (filterKelas !== 'Semua' && item.kelas !== filterKelas) return false;
      if (filterMapel !== 'Semua' && item.mataPelajaran !== filterMapel)
        return false;
      if (!q) return true;
      return (
        item.judul.toLowerCase().includes(q) ||
        item.isiMateri.toLowerCase().includes(q) ||
        item.ringkasan.toLowerCase().includes(q) ||
        item.bab.toLowerCase().includes(q) ||
        item.mataPelajaran.toLowerCase().includes(q) ||
        item.kelas.toLowerCase().includes(q)
      );
    });
  }, [materials, searchQuery, filterKelas, filterMapel]);

  const selectedMaterial = useMemo(
    () => materials.find((m) => m.id === selectedMaterialId) ?? null,
    [materials, selectedMaterialId]
  );

  // Add / Edit triggers (enforces password 271524)
  const requestAddMaterial = () => {
    if (isGuruUnlocked) {
      setEditingMaterial(null);
      setIsFormOpen(true);
    } else {
      setPendingPasswordAction({ type: 'add' });
    }
  };

  const requestEditMaterial = (material: MaterialItem) => {
    if (isGuruUnlocked) {
      setEditingMaterial(material);
      setIsFormOpen(true);
    } else {
      setPendingPasswordAction({ type: 'edit', material });
    }
  };

  const handlePasswordSuccess = () => {
    setIsGuruUnlocked(true);
    if (pendingPasswordAction?.type === 'add') {
      setEditingMaterial(null);
      setIsFormOpen(true);
    } else if (pendingPasswordAction?.type === 'edit') {
      setEditingMaterial(pendingPasswordAction.material);
      setIsFormOpen(true);
    }
    setPendingPasswordAction(null);
  };

  const handleFormSubmit = (values: MaterialFormValues) => {
    const now = new Date().toISOString();
    let nextMaterials: MaterialItem[];

    if (editingMaterial) {
      nextMaterials = materials.map((item) =>
        item.id === editingMaterial.id
          ? { ...item, ...values, updatedAt: now }
          : item
      );
      setSelectedMaterialId(editingMaterial.id);
    } else {
      const newMaterial: MaterialItem = {
        id: `mat-${Date.now()}`,
        ...values,
        updatedAt: now,
      };
      nextMaterials = [newMaterial, ...materials];
      setSelectedMaterialId(newMaterial.id);
    }

    setMaterials(nextMaterials);
    setIsFormOpen(false);
    setEditingMaterial(null);
    void syncToDriveSilently(nextMaterials);
  };

  // Confirmation handlers for Delete, Reset, and Manual Drive Sync
  const executeConfirmedAction = async () => {
    if (!pendingConfirm) return;

    if (pendingConfirm.type === 'delete') {
      const targetId = pendingConfirm.material.id;
      const nextMaterials = materials.filter((item) => item.id !== targetId);
      setMaterials(nextMaterials);
      if (selectedMaterialId === targetId) {
        setSelectedMaterialId(null);
      }
      setPendingConfirm(null);
      await syncToDriveSilently(nextMaterials);
      return;
    }

    if (pendingConfirm.type === 'reset') {
      setMaterials(DEFAULT_MATERIALS);
      setSelectedMaterialId(null);
      setSearchQuery('');
      setFilterKelas('Semua');
      setFilterMapel('Semua');
      setPendingConfirm(null);
      await syncToDriveSilently(DEFAULT_MATERIALS);
      return;
    }

    if (pendingConfirm.type === 'sync-drive') {
      setPendingConfirm(null);
      await syncToDriveSilently(materials);
    }
  };

  const hasActiveFilter =
    searchQuery.trim() !== '' ||
    filterKelas !== 'Semua' ||
    filterMapel !== 'Semua';

  return (
    <div className="min-h-screen flex flex-col text-slate-900 dark:text-slate-100">
      <BleachBackdrop />

      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/90 bg-white/85 dark:bg-[#070B14]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 py-3.5">
          {/* Zone 1: 3-Line Menu Trigger + Single Brand Title */}
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka menu 3 garis kurikulum kelas dan materi"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-rose-500"
            >
              <Menu className="h-5 w-5" />
            </button>
            <a
              href="#beranda"
              onClick={() => setSelectedMaterialId(null)}
              className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
            >
              Poppo Mus Ghahara
            </a>
          </div>

          {/* Zone 2: Concise Single-Line Nav Links */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            <a
              href="#beranda"
              onClick={() => setSelectedMaterialId(null)}
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Beranda
            </a>
            <a
              href="#daftar-materi"
              onClick={() => setSelectedMaterialId(null)}
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Daftar Materi
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Kurikulum
            </button>
            <a
              href="#sinkronisasi-drive"
              onClick={() => setSelectedMaterialId(null)}
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Google Drive
            </a>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={requestAddMaterial}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-rose-700 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <Plus className="h-4 w-4 shrink-0" />
              <span>Tambah Materi</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {selectedMaterial ? (
          <MaterialDetailView
            material={selectedMaterial}
            onBack={() => setSelectedMaterialId(null)}
            onEdit={requestEditMaterial}
            onDelete={(material) =>
              setPendingConfirm({ type: 'delete', material })
            }
          />
        ) : (
          <>
            <DashboardHero
              totalMateri={materials.length}
              totalMapel={Math.max(0, mapelOptions.length - 1)}
              totalBab={babCount}
              totalKelas={Math.max(0, kelasOptions.length - 1)}
              driveUser={driveUser}
              needsDriveAuth={needsDriveAuth}
              driveStatus={driveStatus}
              lastSyncedAt={lastSyncedAt}
              driveError={driveError}
              isLoggingIn={isLoggingIn}
              onGoogleLogin={handleGoogleLogin}
              onGoogleLogout={handleGoogleLogout}
              onManualSyncToDrive={() =>
                setPendingConfirm({ type: 'sync-drive' })
              }
              onOpenCurriculumMenu={() => setDrawerOpen(true)}
            />

            {/* Daftar Materi & Workspace Toolbar */}
            <section id="daftar-materi" aria-label="Daftar Materi Pembelajaran" className="space-y-5">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0D1424]/95 p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                      Daftar Materi Pembelajaran
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Menampilkan{' '}
                      <span className="font-mono-tabular font-semibold text-slate-800 dark:text-slate-200">
                        {filteredMaterials.length}
                      </span>{' '}
                      dari{' '}
                      <span className="font-mono-tabular font-semibold text-slate-800 dark:text-slate-200">
                        {materials.length}
                      </span>{' '}
                      materi · Tersimpan otomatis di browser
                    </p>
                  </div>

                  {/* Workspace Utility Controls: Guru Lock Status, Theme Toggle, Reset */}
                  <div className="flex flex-wrap items-center gap-2">
                    {isGuruUnlocked ? (
                      <button
                        type="button"
                        onClick={() => setIsGuruUnlocked(false)}
                        title="Kunci kembali akses tambah dan edit"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors whitespace-nowrap"
                      >
                        <Unlock className="h-3.5 w-3.5" />
                        <span>Akses Guru Aktif</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPendingPasswordAction({ type: 'add' })}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                      >
                        <Lock className="h-3.5 w-3.5" />
                        <span>Mode Guru</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setIsDark((prev) => !prev)}
                      aria-label={
                        isDark ? 'Ubah ke mode terang' : 'Ubah ke mode gelap'
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                    >
                      {isDark ? (
                        <>
                          <Sun className="h-3.5 w-3.5 text-amber-400" />
                          <span>Mode Terang</span>
                        </>
                      ) : (
                        <>
                          <Moon className="h-3.5 w-3.5 text-slate-700" />
                          <span>Mode Gelap</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setPendingConfirm({ type: 'reset' })}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reset Materi</span>
                    </button>
                  </div>
                </div>

                {/* Search & Filters */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-6 relative">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari judul, isi materi, bab, atau ringkasan..."
                      aria-label="Cari materi pembelajaran"
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                    />
                  </div>

                  <div className="md:col-span-3">
                    <select
                      value={filterKelas}
                      onChange={(e) => setFilterKelas(e.target.value)}
                      aria-label="Filter berdasarkan kelas"
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                    >
                      {kelasOptions.map((kelas) => (
                        <option key={kelas} value={kelas}>
                          {kelas === 'Semua' ? 'Semua Kelas' : kelas}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-3">
                    <select
                      value={filterMapel}
                      onChange={(e) => setFilterMapel(e.target.value)}
                      aria-label="Filter berdasarkan mata pelajaran"
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                    >
                      {mapelOptions.map((mapel) => (
                        <option key={mapel} value={mapel}>
                          {mapel === 'Semua' ? 'Semua Mata Pelajaran' : mapel}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <MaterialList
                materials={filteredMaterials}
                totalCount={materials.length}
                hasActiveFilter={hasActiveFilter}
                onSelectMaterial={(material) =>
                  setSelectedMaterialId(material.id)
                }
                onEditMaterial={requestEditMaterial}
                onDeleteMaterial={(material) =>
                  setPendingConfirm({ type: 'delete', material })
                }
                onAddMaterial={requestAddMaterial}
                onResetFilters={() => {
                  setSearchQuery('');
                  setFilterKelas('Semua');
                  setFilterMapel('Semua');
                }}
              />
            </section>
          </>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="mt-12 border-t border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-[#070B14]/80">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-2 px-4 sm:px-6 py-5 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Poppo Mus Ghahara · Portal Pembelajaran Sekolah</p>
          <p>Penyimpanan browser otomatis & sinkronisasi Google Drive</p>
        </div>
      </footer>

      {/* 3-Line Hamburger Hierarchy Drawer */}
      <HierarchyDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        materials={materials}
        selectedMaterialId={selectedMaterialId}
        onSelectMaterial={(material) => setSelectedMaterialId(material.id)}
        onFilterByHierarchy={(kelas, mapel) => {
          setSelectedMaterialId(null);
          setFilterKelas(kelas);
          setFilterMapel(mapel ?? 'Semua');
        }}
      />

      {/* Password Verification Modal (271524) */}
      <PasswordModal
        isOpen={pendingPasswordAction !== null}
        actionLabel={
          pendingPasswordAction?.type === 'edit'
            ? `Edit "${pendingPasswordAction.material.judul}"`
            : 'Tambah Materi Baru'
        }
        onClose={() => setPendingPasswordAction(null)}
        onSuccess={handlePasswordSuccess}
      />

      {/* Add / Edit Material Form Modal */}
      <MaterialFormModal
        isOpen={isFormOpen}
        editingMaterial={editingMaterial}
        onClose={() => {
          setIsFormOpen(false);
          setEditingMaterial(null);
        }}
        onSubmit={handleFormSubmit}
      />

      {/* Confirmation Modal for Delete / Reset / Drive Overwrite */}
      <ConfirmModal
        isOpen={pendingConfirm !== null}
        title={
          pendingConfirm?.type === 'delete'
            ? 'Hapus Materi Pembelajaran?'
            : pendingConfirm?.type === 'reset'
            ? 'Reset ke Materi Bawaan?'
            : 'Simpan & Timpa Data di Google Drive?'
        }
        description={
          pendingConfirm?.type === 'delete'
            ? `Anda yakin ingin menghapus materi "${pendingConfirm.material.judul}" (${pendingConfirm.material.kelas} · ${pendingConfirm.material.mataPelajaran})? Perubahan akan tersimpan otomatis di browser dan disinkronkan ke Google Drive jika terhubung.`
            : pendingConfirm?.type === 'reset'
            ? 'Semua materi tambahan atau perubahan lokal akan diganti kembali dengan daftar materi bawaan sekolah. Jika terhubung ke Google Drive, file materi di Drive juga akan diperbarui.'
            : `Data materi saat ini (${materials.length} materi) akan diunggah dan memperbarui file poppo_mus_ghahara_materi.json di Google Drive Anda.`
        }
        confirmLabel={
          pendingConfirm?.type === 'delete'
            ? 'Ya, Hapus Materi'
            : pendingConfirm?.type === 'reset'
            ? 'Ya, Reset Materi'
            : 'Ya, Simpan ke Drive'
        }
        variant={pendingConfirm?.type === 'sync-drive' ? 'primary' : 'danger'}
        onCancel={() => setPendingConfirm(null)}
        onConfirm={() => void executeConfirmedAction()}
      />
    </div>
  );
}
