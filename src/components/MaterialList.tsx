import {
  BookOpen,
  ExternalLink,
  FileText,
  Globe,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  Video,
} from 'lucide-react';
import { MaterialItem, normalizeExternalUrl } from '../types/material';

interface MaterialListProps {
  materials: MaterialItem[];
  totalCount: number;
  hasActiveFilter: boolean;
  onSelectMaterial: (material: MaterialItem) => void;
  onEditMaterial: (material: MaterialItem) => void;
  onDeleteMaterial: (material: MaterialItem) => void;
  onAddMaterial: () => void;
  onResetFilters: () => void;
}

export function MaterialList({
  materials,
  totalCount,
  hasActiveFilter,
  onSelectMaterial,
  onEditMaterial,
  onDeleteMaterial,
  onAddMaterial,
  onResetFilters,
}: MaterialListProps) {
  if (materials.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0D1424]/95 p-10 text-center">
        <BookOpen className="mx-auto h-10 w-10 text-slate-400 dark:text-slate-500" />
        <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
          {totalCount === 0
            ? 'Belum ada materi tersimpan'
            : 'Materi tidak ditemukan'}
        </h3>
        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          {totalCount === 0
            ? 'Tambahkan materi pembelajaran pertama atau pulihkan materi bawaan sekolah.'
            : 'Tidak ada materi yang cocok dengan kata kunci atau filter kelas dan mata pelajaran.'}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {hasActiveFilter && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Hapus Filter</span>
            </button>
          )}
          <button
            type="button"
            onClick={onAddMaterial}
            className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Tambah Materi</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {materials.map((item) => {
        const htmlHref = normalizeExternalUrl(item.htmlMediaUrl);
        const videoHref = normalizeExternalUrl(item.videoUrl);
        const docHref = normalizeExternalUrl(item.docUrl);

        return (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0D1424]/95 p-6 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
          >
            <div>
              {/* Unboxed inline metadata */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-rose-600 dark:text-rose-400">
                  {item.kelas}
                </span>
                <span aria-hidden="true">·</span>
                <span>{item.mataPelajaran}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate max-w-[220px]">{item.bab}</span>
              </div>

              <button
                type="button"
                onClick={() => onSelectMaterial(item)}
                className="mt-2.5 text-left group block w-full focus-visible:outline-2 focus-visible:outline-rose-500 rounded-md"
              >
                <h3 className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                  {item.judul}
                </h3>
              </button>

              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
                {item.ringkasan || item.isiMateri}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
              {/* Direct One-Click Media Links (No copy needed!) */}
              <div className="flex flex-wrap items-center gap-2">
                {htmlHref && (
                  <a
                    href={htmlHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/80 px-3 py-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/60 transition-colors whitespace-nowrap"
                  >
                    <Globe className="h-3.5 w-3.5 shrink-0" />
                    <span>Media Pembelajaran Interaktif</span>
                    <ExternalLink className="h-3 w-3 shrink-0 opacity-75" />
                  </a>
                )}

                {videoHref && (
                  <a
                    href={videoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/80 px-3 py-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/60 transition-colors whitespace-nowrap"
                  >
                    <Video className="h-3.5 w-3.5 shrink-0" />
                    <span>Video</span>
                    <ExternalLink className="h-3 w-3 shrink-0 opacity-75" />
                  </a>
                )}

                {docHref && (
                  <a
                    href={docHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/80 px-3 py-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/60 transition-colors whitespace-nowrap"
                  >
                    <FileText className="h-3.5 w-3.5 shrink-0" />
                    <span>Soal ({item.docFormat})</span>
                    <ExternalLink className="h-3 w-3 shrink-0 opacity-75" />
                  </a>
                )}
              </div>

              {/* Card Bottom Controls */}
              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onSelectMaterial(item)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-slate-100 px-3.5 py-2 text-xs font-semibold text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white transition-colors whitespace-nowrap shrink-0"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Baca Materi</span>
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onEditMaterial(item)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Pencil className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteMaterial(item)}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 dark:border-rose-900/80 px-3 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
