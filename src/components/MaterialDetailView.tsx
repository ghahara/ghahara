import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ExternalLink,
  FileText,
  Globe,
  Pencil,
  Play,
  Trash2,
  Video,
} from 'lucide-react';
import {
  extractYouTubeEmbedUrl,
  getUrlHostname,
  MaterialItem,
  normalizeExternalUrl,
} from '../types/material';

interface MaterialDetailViewProps {
  material: MaterialItem;
  onBack: () => void;
  onEdit: (material: MaterialItem) => void;
  onDelete: (material: MaterialItem) => void;
}

export function MaterialDetailView({
  material,
  onBack,
  onEdit,
  onDelete,
}: MaterialDetailViewProps) {
  const [showVideoEmbed, setShowVideoEmbed] = useState(false);

  const htmlHref = normalizeExternalUrl(material.htmlMediaUrl);
  const videoHref = normalizeExternalUrl(material.videoUrl);
  const docHref = normalizeExternalUrl(material.docUrl);
  const youtubeEmbed = extractYouTubeEmbedUrl(material.videoUrl);

  return (
    <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0D1424]/95 p-6 sm:p-8 shadow-sm">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Daftar Materi</span>
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onEdit(material)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Pencil className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            <span>Edit</span>
          </button>
          <button
            type="button"
            onClick={() => onDelete(material)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 px-4 py-2 text-sm font-medium text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-950/80 transition-colors whitespace-nowrap shrink-0"
          >
            <Trash2 className="h-4 w-4" />
            <span>Hapus</span>
          </button>
        </div>
      </div>

      {/* Header Metadata (Unboxed typography per Zero-Pill rule) */}
      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span className="text-rose-600 dark:text-rose-400 font-semibold">
            {material.kelas}
          </span>
          <span aria-hidden="true">/</span>
          <span>{material.mataPelajaran}</span>
          <span aria-hidden="true">/</span>
          <span>{material.bab}</span>
        </div>

        <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
          {material.judul}
        </h1>
      </header>

      {/* Ringkasan */}
      {material.ringkasan && (
        <section
          aria-label="Ringkasan Materi"
          className="mt-6 rounded-xl border border-sky-200 dark:border-sky-900/70 bg-sky-50/70 dark:bg-sky-950/30 p-5"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-800 dark:text-sky-300">
            <BookOpen className="h-4 w-4 shrink-0" />
            <span>Ringkasan Materi</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
            {material.ringkasan}
          </p>
        </section>
      )}

      {/* Direct Click Media Action Cards (No copying required!) */}
      <section aria-label="Media Pembelajaran" className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Media Pembelajaran Interaktif (HTML) */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-4">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Globe className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
              <span>Media Pembelajaran Interaktif</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 truncate">
              {htmlHref ? getUrlHostname(htmlHref) : 'Belum ada tautan HTML'}
            </p>
          </div>
          {htmlHref ? (
            <a
              href={htmlHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap"
            >
              <span>Media Pembelajaran Interaktif</span>
              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>
          ) : (
            <span className="mt-4 inline-flex w-full items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-xs text-slate-400">
              Tidak tersedia
            </span>
          )}
        </div>

        {/* 2. Video Pembelajaran */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-4">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Video className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
              <span>Video Pembelajaran</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 truncate">
              {videoHref ? getUrlHostname(videoHref) : 'Belum ada tautan video'}
            </p>
          </div>
          {videoHref ? (
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={videoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 transition-colors whitespace-nowrap"
              >
                <span>Buka Video</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
              {youtubeEmbed && (
                <button
                  type="button"
                  onClick={() => setShowVideoEmbed((prev) => !prev)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>{showVideoEmbed ? 'Tutup Pemutar' : 'Putar di Halaman'}</span>
                </button>
              )}
            </div>
          ) : (
            <span className="mt-4 inline-flex w-full items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-xs text-slate-400">
              Tidak tersedia
            </span>
          )}
        </div>

        {/* 3. Contoh Soal / Catatan (DOC atau PDF) */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-4">
          <div>
            <div className="flex items-center justify-between gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span className="truncate">Contoh Soal / Catatan</span>
              </div>
              <span className="font-mono-tabular text-xs font-semibold text-amber-700 dark:text-amber-300 shrink-0">
                {material.docFormat}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 truncate">
              {docHref ? getUrlHostname(docHref) : `Dokumen ${material.docFormat} belum ditautkan`}
            </p>
          </div>
          {docHref ? (
            <a
              href={docHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-700 transition-colors whitespace-nowrap"
            >
              <span>Buka Soal ({material.docFormat})</span>
              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>
          ) : (
            <span className="mt-4 inline-flex w-full items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-xs text-slate-400">
              Lihat catatan di bawah
            </span>
          )}
        </div>
      </section>

      {/* Inline YouTube Player (Optional toggle) */}
      {showVideoEmbed && youtubeEmbed && (
        <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-black aspect-video">
          <iframe
            src={youtubeEmbed}
            title={`Video ${material.judul}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
      )}

      {/* Isi Materi / Penjelasan Lengkap */}
      <section aria-label="Isi Materi" className="mt-8">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2.5">
          Isi Materi & Penjelasan
        </h2>
        <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line max-w-[75ch]">
          {material.isiMateri}
        </div>
      </section>

      {/* Contoh Soal & Catatan Tertulis */}
      {material.contohSoalCatatan && (
        <section
          aria-label="Contoh Soal dan Catatan"
          className="mt-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Contoh Soal & Catatan
            </h2>
            <span className="font-mono-tabular text-xs font-medium text-slate-500 dark:text-slate-400">
              Format {material.docFormat}
            </span>
          </div>
          <div className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line">
            {material.contohSoalCatatan}
          </div>
        </section>
      )}
    </article>
  );
}
