import { FormEvent, useEffect, useState } from 'react';
import { FileText, Globe, Video, X } from 'lucide-react';
import { DocFormat, MaterialFormValues, MaterialItem } from '../types/material';

interface MaterialFormModalProps {
  isOpen: boolean;
  editingMaterial: MaterialItem | null;
  onClose: () => void;
  onSubmit: (values: MaterialFormValues) => void;
}

const EMPTY_FORM: MaterialFormValues = {
  kelas: 'Kelas X',
  mataPelajaran: 'Matematika',
  bab: '',
  judul: '',
  isiMateri: '',
  ringkasan: '',
  htmlMediaUrl: '',
  videoUrl: '',
  docFormat: 'PDF',
  docUrl: '',
  contohSoalCatatan: '',
};

export function MaterialFormModal({
  isOpen,
  editingMaterial,
  onClose,
  onSubmit,
}: MaterialFormModalProps) {
  const [form, setForm] = useState<MaterialFormValues>(EMPTY_FORM);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingMaterial) {
      setForm({
        kelas: editingMaterial.kelas,
        mataPelajaran: editingMaterial.mataPelajaran,
        bab: editingMaterial.bab,
        judul: editingMaterial.judul,
        isiMateri: editingMaterial.isiMateri,
        ringkasan: editingMaterial.ringkasan,
        htmlMediaUrl: editingMaterial.htmlMediaUrl,
        videoUrl: editingMaterial.videoUrl,
        docFormat: editingMaterial.docFormat,
        docUrl: editingMaterial.docUrl,
        contohSoalCatatan: editingMaterial.contohSoalCatatan,
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setError('');
  }, [editingMaterial, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.judul.trim() || !form.bab.trim() || !form.isiMateri.trim()) {
      setError('Judul Materi, Topik/Bab, dan Isi Materi wajib diisi.');
      return;
    }
    onSubmit({
      ...form,
      kelas: form.kelas.trim() || 'Kelas X',
      mataPelajaran: form.mataPelajaran.trim() || 'Umum',
      bab: form.bab.trim(),
      judul: form.judul.trim(),
      isiMateri: form.isiMateri.trim(),
      ringkasan: form.ringkasan.trim(),
      htmlMediaUrl: form.htmlMediaUrl.trim(),
      videoUrl: form.videoUrl.trim(),
      docUrl: form.docUrl.trim(),
      contohSoalCatatan: form.contohSoalCatatan.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={editingMaterial ? 'Edit Materi' : 'Tambah Materi Baru'}
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs"
      />
      <div className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-slate-100 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-6 py-4">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight">
              {editingMaterial ? 'Edit Materi Pembelajaran' : 'Tambah Materi Baru'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Materi tersimpan otomatis di browser dan dapat disinkronkan ke Google Drive.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form materi"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {error && (
            <div className="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/50 px-4 py-3 text-xs font-medium text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          {/* Kelas & Mata Pelajaran */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="input-kelas"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Kelas
              </label>
              <input
                id="input-kelas"
                list="kelas-options"
                value={form.kelas}
                onChange={(e) => setForm({ ...form, kelas: e.target.value })}
                placeholder="Contoh: Kelas X"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
              />
              <datalist id="kelas-options">
                <option value="Kelas X" />
                <option value="Kelas XI" />
                <option value="Kelas XII" />
              </datalist>
            </div>

            <div>
              <label
                htmlFor="input-mapel"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Mata Pelajaran
              </label>
              <input
                id="input-mapel"
                list="mapel-options"
                value={form.mataPelajaran}
                onChange={(e) =>
                  setForm({ ...form, mataPelajaran: e.target.value })
                }
                placeholder="Contoh: Matematika"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
              />
              <datalist id="mapel-options">
                <option value="Matematika" />
                <option value="Fisika" />
                <option value="Biologi" />
                <option value="Kimia" />
                <option value="Informatika" />
                <option value="Bahasa Indonesia" />
                <option value="Bahasa Inggris" />
                <option value="Sejarah" />
              </datalist>
            </div>
          </div>

          {/* Topik / Bab & Judul Materi */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="input-bab"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Topik / Bab <span className="text-rose-500">*</span>
              </label>
              <input
                id="input-bab"
                type="text"
                required
                value={form.bab}
                onChange={(e) => setForm({ ...form, bab: e.target.value })}
                placeholder="Contoh: Bab 1: Eksponen & Logaritma"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="input-judul"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Judul Materi <span className="text-rose-500">*</span>
              </label>
              <input
                id="input-judul"
                type="text"
                required
                value={form.judul}
                onChange={(e) => setForm({ ...form, judul: e.target.value })}
                placeholder="Masukkan judul materi..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
              />
            </div>
          </div>

          {/* Isi Materi / Penjelasan */}
          <div>
            <label
              htmlFor="input-isi"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Isi Materi / Penjelasan <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="input-isi"
              rows={5}
              required
              value={form.isiMateri}
              onChange={(e) => setForm({ ...form, isiMateri: e.target.value })}
              placeholder="Tuliskan penjelasan lengkap materi pembelajaran..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm leading-relaxed focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
            />
          </div>

          {/* Ringkasan */}
          <div>
            <label
              htmlFor="input-ringkasan"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Ringkasan Materi
            </label>
            <textarea
              id="input-ringkasan"
              rows={2}
              value={form.ringkasan}
              onChange={(e) => setForm({ ...form, ringkasan: e.target.value })}
              placeholder="Intisari singkat materi agar mudah diingat siswa..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
            />
          </div>

          {/* Media Pembelajaran Interaktif (HTML) & Video */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="input-html-url"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                <Globe className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                <span>Media Pembelajaran Interaktif (HTML URL)</span>
              </label>
              <input
                id="input-html-url"
                type="text"
                value={form.htmlMediaUrl}
                onChange={(e) =>
                  setForm({ ...form, htmlMediaUrl: e.target.value })
                }
                placeholder="https://phet.colorado.edu/sims/html/..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Langsung dapat diklik menuju situs tanpa perlu disalin.
              </p>
            </div>

            <div>
              <label
                htmlFor="input-video-url"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                <Video className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
                <span>Link Video Pembelajaran</span>
              </label>
              <input
                id="input-video-url"
                type="text"
                value={form.videoUrl}
                onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                placeholder="https://youtube.com/watch?v=..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
              />
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Klik langsung membuka situs video tanpa perlu disalin.
              </p>
            </div>
          </div>

          {/* Contoh Soal / Catatan (DOC atau PDF) */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <FileText className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <span>Contoh Soal / Catatan (DOC atau PDF)</span>
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 p-1">
                {(['PDF', 'DOC'] as DocFormat[]).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setForm({ ...form, docFormat: fmt })}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      form.docFormat === fmt
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="input-doc-url"
                className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1"
              >
                Tautan File {form.docFormat} (Google Drive / URL Dokumen)
              </label>
              <input
                id="input-doc-url"
                type="text"
                value={form.docUrl}
                onChange={(e) => setForm({ ...form, docUrl: e.target.value })}
                placeholder={`https://drive.google.com/... (Format ${form.docFormat})`}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="input-soal-catatan"
                className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1"
              >
                Catatan & Contoh Soal Tertulis (Opsional)
              </label>
              <textarea
                id="input-soal-catatan"
                rows={3}
                value={form.contohSoalCatatan}
                onChange={(e) =>
                  setForm({ ...form, contohSoalCatatan: e.target.value })
                }
                placeholder="Tuliskan ringkasan contoh soal, pembahasan, atau catatan tugas..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 transition-colors whitespace-nowrap shrink-0"
            >
              {editingMaterial ? 'Simpan Perubahan' : 'Simpan Materi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
