import { useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  FolderOpen,
  GraduationCap,
  Layers,
  X,
} from 'lucide-react';
import { MaterialItem } from '../types/material';

interface HierarchyDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  materials: MaterialItem[];
  selectedMaterialId: string | null;
  onSelectMaterial: (material: MaterialItem) => void;
  onFilterByHierarchy: (kelas: string, mapel?: string) => void;
}

type HierarchyTree = Record<
  string,
  Record<string, Record<string, MaterialItem[]>>
>;

export function HierarchyDrawer({
  isOpen,
  onClose,
  materials,
  selectedMaterialId,
  onSelectMaterial,
  onFilterByHierarchy,
}: HierarchyDrawerProps) {
  const [expandedKelas, setExpandedKelas] = useState<Record<string, boolean>>({
    'Kelas X': true,
  });
  const [expandedMapel, setExpandedMapel] = useState<Record<string, boolean>>({});
  const [expandedBab, setExpandedBab] = useState<Record<string, boolean>>({});

  const tree = useMemo<HierarchyTree>(() => {
    const grouped: HierarchyTree = {};
    for (const item of materials) {
      const k = item.kelas.trim() || 'Umum';
      const m = item.mataPelajaran.trim() || 'Mata Pelajaran';
      const b = item.bab.trim() || 'Bab Umum';
      if (!grouped[k]) grouped[k] = {};
      if (!grouped[k][m]) grouped[k][m] = {};
      if (!grouped[k][m][b]) grouped[k][m][b] = [];
      grouped[k][m][b].push(item);
    }
    return grouped;
  }, [materials]);

  if (!isOpen) return null;

  const toggleKelas = (kelas: string) => {
    setExpandedKelas((prev) => ({ ...prev, [kelas]: !prev[kelas] }));
  };

  const toggleMapel = (key: string) => {
    setExpandedMapel((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleBab = (key: string) => {
    setExpandedBab((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const kelasKeys = Object.keys(tree).sort();

  return (
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label="Menu Navigasi Kurikulum"
    >
      {/* Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-sm flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B111E] text-slate-900 dark:text-slate-100 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-5 py-4">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold tracking-tight truncate">
              Menu Kurikulum
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Kelas / Mata Pelajaran / Bab / Materi
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu kurikulum"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-rose-500"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {kelasKeys.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-6 text-center text-sm text-slate-500 dark:text-slate-400">
              Belum ada materi tersimpan.
            </div>
          ) : (
            kelasKeys.map((kelas) => {
              const mapelObj = tree[kelas];
              const mapelKeys = Object.keys(mapelObj).sort();
              const isKelasOpen = !!expandedKelas[kelas];
              const totalInKelas = mapelKeys.reduce(
                (acc, m) =>
                  acc +
                  Object.values(mapelObj[m]).reduce((bAcc, arr) => bAcc + arr.length, 0),
                0
              );

              return (
                <div
                  key={kelas}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50"
                >
                  {/* Level 1: Kelas */}
                  <div className="flex items-center justify-between gap-2 p-2">
                    <button
                      type="button"
                      onClick={() => toggleKelas(kelas)}
                      className="flex flex-1 items-center gap-2.5 rounded-lg px-2 py-2 text-left text-sm font-semibold text-slate-900 dark:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-slate-800/70 transition-colors min-h-[40px]"
                    >
                      {isKelasOpen ? (
                        <ChevronDown className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                      ) : (
                        <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                      )}
                      <GraduationCap className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                      <span className="truncate">{kelas}</span>
                      <span className="ml-auto font-mono-tabular text-xs font-normal text-slate-500 dark:text-slate-400">
                        {totalInKelas}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onFilterByHierarchy(kelas);
                        onClose();
                      }}
                      className="shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium text-sky-700 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-sky-950/60 transition-colors"
                    >
                      Lihat
                    </button>
                  </div>

                  {/* Level 2: Mata Pelajaran */}
                  {isKelasOpen && (
                    <div className="border-t border-slate-200 dark:border-slate-800 px-3 py-2 space-y-1.5">
                      {mapelKeys.map((mapel) => {
                        const mapelKey = `${kelas}::${mapel}`;
                        const isMapelOpen = !!expandedMapel[mapelKey];
                        const babObj = mapelObj[mapel];
                        const babKeys = Object.keys(babObj).sort();

                        return (
                          <div key={mapelKey} className="space-y-1">
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => toggleMapel(mapelKey)}
                                className="flex flex-1 items-center gap-2 rounded-lg px-2 py-2 text-left text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors min-h-[40px]"
                              >
                                {isMapelOpen ? (
                                  <ChevronDown className="h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                                ) : (
                                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                                )}
                                <Layers className="h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                                <span className="truncate">{mapel}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onFilterByHierarchy(kelas, mapel);
                                  onClose();
                                }}
                                className="shrink-0 rounded px-2 py-1 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                              >
                                Filter
                              </button>
                            </div>

                            {/* Level 3: Bab */}
                            {isMapelOpen && (
                              <div className="ml-4 pl-2 border-l border-slate-200 dark:border-slate-800 space-y-1">
                                {babKeys.map((bab) => {
                                  const babKey = `${mapelKey}::${bab}`;
                                  const isBabOpen = expandedBab[babKey] ?? true;
                                  const items = babObj[bab];

                                  return (
                                    <div key={babKey} className="space-y-1">
                                      <button
                                        type="button"
                                        onClick={() => toggleBab(babKey)}
                                        className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/70 transition-colors min-h-[36px]"
                                      >
                                        {isBabOpen ? (
                                          <ChevronDown className="h-3 w-3 shrink-0 text-amber-600 dark:text-amber-400" />
                                        ) : (
                                          <ChevronRight className="h-3 w-3 shrink-0 text-slate-400" />
                                        )}
                                        <FolderOpen className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                                        <span className="truncate">{bab}</span>
                                      </button>

                                      {/* Level 4: Materi */}
                                      {isBabOpen && (
                                        <div className="ml-4 space-y-1">
                                          {items.map((mat) => {
                                            const isSelected = mat.id === selectedMaterialId;
                                            return (
                                              <button
                                                key={mat.id}
                                                type="button"
                                                onClick={() => {
                                                  onSelectMaterial(mat);
                                                  onClose();
                                                }}
                                                className={`flex w-full items-start gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors min-h-[38px] ${
                                                  isSelected
                                                    ? 'bg-rose-600 text-white font-medium'
                                                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                                                }`}
                                              >
                                                <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-80" />
                                                <span className="line-clamp-2">{mat.judul}</span>
                                              </button>
                                            );
                                          })}
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
}
