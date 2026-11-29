import { MaterialItem } from '../types/material';

export const DEFAULT_MATERIALS: MaterialItem[] = [
  {
    id: 'mat-x-mtk-1',
    kelas: 'Kelas X',
    mataPelajaran: 'Matematika',
    bab: 'Bab 1: Eksponen & Logaritma',
    judul: 'Sifat Bilangan Berpangkat & Grafik Eksponen',
    isiMateri: `Eksponen adalah bentuk perkalian berulang suatu bilangan dengan dirinya sendiri sebanyak pangkat yang ditentukan. Jika a adalah bilangan real dan n adalah bilangan bulat positif, maka a^n menyatakan hasil kali a sebanyak n faktor.\n\nSifat-sifat dasar eksponen yang wajib dikuasai:\n1. Perkalian basis sama: a^m × a^n = a^(m+n)\n2. Pembagian basis sama: a^m / a^n = a^(m-n), dengan a ≠ 0\n3. Pangkat dipangkatkan: (a^m)^n = a^(m×n)\n4. Pangkat nol: a^0 = 1 untuk semua a ≠ 0\n5. Pangkat negatif: a^(-n) = 1 / a^n\n\nDalam pemodelan dunia nyata, fungsi eksponensial f(x) = a·b^x digunakan untuk memprediksi pertumbuhan penduduk, peluruhan zat radioaktif, dan bunga majemuk perbankan.`,
    ringkasan:
      'Eksponen menyederhanakan perkalian berulang. Operasi pangkat memiliki aturan penjumlahan pada perkalian basis sama, pengurangan pada pembagian, dan perkalian pangkat saat dipangkatkan lagi.',
    htmlMediaUrl: 'https://www.geogebra.org/m/m6d6v5b2',
    videoUrl: 'https://www.youtube.com/watch?v=LW4X_7Z0x-I',
    docFormat: 'PDF',
    docUrl: 'https://static.buku.kemdikbud.go.id/content/pdf/bukuteks/kurikulum21/Matematika-BS-KLS-X.pdf',
    contohSoalCatatan:
      'Contoh Soal 1: Sederhanakan (2^4 × 2^3) / 2^5.\nPembahasan: 2^(4+3-5) = 2^2 = 4.\n\nContoh Soal 2: Jika 3^(x-1) = 27, tentukan nilai x.\nPembahasan: 27 = 3^3, sehingga x - 1 = 3 → x = 4.',
    updatedAt: '2026-11-20T08:00:00.000Z',
  },
  {
    id: 'mat-x-fis-1',
    kelas: 'Kelas X',
    mataPelajaran: 'Fisika',
    bab: 'Bab 1: Pengukuran & Besaran',
    judul: 'Ketidakpastian Pengukuran & Angka Penting',
    isiMateri: `Pengukuran dalam fisika selalu memiliki keterbatasan ketelitian alat ukur, sehingga setiap hasil ukur ditulis bersama nilai ketidakpastiannya: x = x0 ± Δx.\n\nAlat ukur panjang utama:\n- Mistar: ketelitian 0,1 cm (Δx = 0,05 cm)\n- Jangka Sorong: ketelitian 0,01 cm (Δx = 0,005 cm)\n- Mikrometer Sekrup: ketelitian 0,01 mm (Δx = 0,005 mm)\n\nAturan Angka Penting (AP):\n1. Semua angka bukan nol adalah angka penting.\n2. Angka nol di antara angka bukan nol termasuk angka penting (contoh: 205 memiliki 3 AP).\n3. Angka nol di sebelah kiri angka bukan nol bukan angka penting (contoh: 0,0045 memiliki 2 AP).`,
    ringkasan:
      'Setiap pengukuran fisika memadukan pembacaan skala utama dan nonius serta menyertakan batas ketidakpastian sesuai ketelitian alat.',
    htmlMediaUrl: 'https://phet.colorado.edu/sims/html/pendulum-lab/latest/pendulum-lab_all.html',
    videoUrl: 'https://www.youtube.com/watch?v=9xJ6g2f1b4c',
    docFormat: 'DOC',
    docUrl: 'https://docs.google.com/document/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/preview',
    contohSoalCatatan:
      'Latihan: Sebuah pelat logam diukur memakai mikrometer sekrup menunjukkan skala utama 4,5 mm dan skala putar berimpit pada angka 23.\nHasil ukur = 4,5 mm + (23 × 0,01 mm) = 4,73 mm.',
    updatedAt: '2026-11-21T09:30:00.000Z',
  },
  {
    id: 'mat-x-inf-1',
    kelas: 'Kelas X',
    mataPelajaran: 'Informatika',
    bab: 'Bab 2: Berpikir Komputasional',
    judul: 'Algoritma Pencarian & Pengurutan Data',
    isiMateri: `Berpikir komputasional melatih siswa memecah masalah kompleks menjadi langkah-langkah logis yang dapat dieksekusi oleh manusia maupun komputer.\n\nEmpat pilar utama:\n1. Dekomposisi: Memecah masalah besar menjadi sub-masalah kecil.\n2. Pengenalan Pola: Menemukan kesamaan karakteristik antar data.\n3. Abstraksi: Memfokuskan informasi inti dan mengabaikan detail yang tidak relevan.\n4. Algoritma: Menyusun urutan instruksi terstruktur.\n\nPada materi pengurutan (Sorting), siswa membandingkan Bubble Sort (menukar elemen bersebelahan) dan Insertion Sort (menyisipkan elemen pada posisi terurut) serta pencarian Linear Search vs Binary Search pada data terurut.`,
    ringkasan:
      'Empat pilar berpikir komputasional membantu merancang algoritma pencarian (Linear & Binary Search) serta pengurutan data secara efisien.',
    htmlMediaUrl: 'https://visualgo.net/en/sorting',
    videoUrl: 'https://www.youtube.com/watch?v=kPRA0W1kECg',
    docFormat: 'PDF',
    docUrl: 'https://static.buku.kemdikbud.go.id/content/pdf/bukuteks/kurikulum21/Informatika-BS-KLS-X.pdf',
    contohSoalCatatan:
      'Soal Analisis: Diketahui larik terurut [4, 9, 15, 22, 31, 45, 58]. Berapa langkah perbandingan Binary Search untuk menemukan angka 45?\nJawab: Langkah 1 cek tengah (22), Langkah 2 cek kanan tengah (45) → Ditemukan dalam 2 langkah!',
    updatedAt: '2026-11-22T10:15:00.000Z',
  },
  {
    id: 'mat-xi-fis-1',
    kelas: 'Kelas XI',
    mataPelajaran: 'Fisika',
    bab: 'Bab 1: Dinamika Gerak & Hukum Newton',
    judul: 'Gaya Gesek, Bidang Miring & Energi Kinetik',
    isiMateri: `Hukum II Newton menyatakan bahwa percepatan sebuah benda berbanding lurus dengan resultan gaya yang bekerja padanya dan berbanding terbalik dengan massanya (ΣF = m · a).\n\nPada bidang miring dengan sudut kemiringan θ:\n- Komponen gaya berat sejajar bidang: w_x = m·g·sin(θ)\n- Komponen gaya berat tegak lurus bidang: w_y = m·g·cos(θ)\n- Gaya Normal: N = m·g·cos(θ)\n- Gaya Gesek Kinetis: f_k = μ_k · N\n\nHukum Kekekalan Energi Mekanik berlaku bila tidak ada gaya luar non-konservatif: Em1 = Em2 atau Ep1 + Ek1 = Ep2 + Ek2.`,
    ringkasan:
      'Analisis gaya pada bidang miring menguraikan berat menjadi komponen sinus dan kosinus untuk menghitung percepatan benda serta energi mekanik.',
    htmlMediaUrl: 'https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_all.html',
    videoUrl: 'https://www.youtube.com/watch?v=kKKM8Y-u7ds',
    docFormat: 'PDF',
    docUrl: 'https://static.buku.kemdikbud.go.id/content/pdf/bukuteks/kurikulum21/Fisika-BS-KLS-XI.pdf',
    contohSoalCatatan:
      'Contoh Soal: Balok bermassa 4 kg meluncur pada bidang miring licin bersudut 30° (g = 10 m/s²). Hitung percepatan balok!\nPenyelesaian: a = g·sin(30°) = 10 × 0,5 = 5 m/s².',
    updatedAt: '2026-11-23T11:20:00.000Z',
  },
  {
    id: 'mat-xi-bio-1',
    kelas: 'Kelas XI',
    mataPelajaran: 'Biologi',
    bab: 'Bab 2: Struktur & Fungsi Sel',
    judul: 'Transpor Membran: Difusi, Osmosis & Transpor Aktif',
    isiMateri: `Membran sel bersifat selektif permeabel (semipermeabel), mengatur keluar-masuknya zat untuk menjaga homeostasis sel.\n\nJenis mekanisme transpor:\n1. Transpor Pasif (tanpa ATP, mengikuti gradien konsentrasi):\n   - Difusi sederhana & difusi terfasilitasi melalui protein kanal.\n   - Osmosis: perpindahan molekul pelarut (air) dari larutan hipotonik ke hipertonik melalui membran semipermeabel.\n2. Transpor Aktif (membutuhkan energi ATP, melawan gradien konsentrasi):\n   - Pompa ion Natrium-Kalium (Na+/K+).\n   - Endositosis (fagositosis & pinositosis) serta Eksositosis.`,
    ringkasan:
      'Transpor pasif berlangsung alami tanpa ATP mengikuti gradien konsentrasi, sedangkan transpor aktif memerlukan ATP untuk memompa zat melawan gradien.',
    htmlMediaUrl: 'https://phet.colorado.edu/sims/html/membrane-transport/latest/membrane-transport_all.html',
    videoUrl: 'https://www.youtube.com/watch?v=Ptmlvtei8hw',
    docFormat: 'DOC',
    docUrl: 'https://docs.google.com/document/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/preview',
    contohSoalCatatan:
      'Catatan Penting: Jika sel tumbuhan diletakkan dalam larutan garam pekat (hipertonik), air keluar dari vakuola sehingga membran plasma terlepas dari dinding sel. Peristiwa ini disebut plasmolisis.',
    updatedAt: '2026-11-24T13:45:00.000Z',
  },
  {
    id: 'mat-xii-mtk-1',
    kelas: 'Kelas XII',
    mataPelajaran: 'Matematika',
    bab: 'Bab 1: Kalkulus Diferensial & Integral',
    judul: 'Turunan Fungsi Aljabar & Aplikasi Nilai Stasioner',
    isiMateri: `Turunan pertama fungsi f(x) terhadap x didefinisikan sebagai limit perubahan rata-rata ketika Δx mendekati nol, yang secara geometris menyatakan gradien garis singgung kurva di titik tersebut.\n\nRumus dasar turunan:\n- Jika f(x) = a·x^n, maka f\'(x) = a·n·x^(n-1)\n- Aturan Rantai: jika y = (u(x))^n, maka y\' = n·(u(x))^(n-1) · u\'(x)\n\nAplikasi Turunan:\n1. Fungsi naik saat f\'(x) > 0 dan fungsi turun saat f\'(x) < 0.\n2. Titik stasioner (nilai maksimum/minimum lokal) tercapai ketika f\'(x) = 0.`,
    ringkasan:
      'Turunan mengukur laju perubahan sesaat dan gradien garis singgung; syarat f\'(x) = 0 digunakan mencari nilai maksimum dan minimum dalam optimasi.',
    htmlMediaUrl: 'https://phet.colorado.edu/sims/html/calculus-grapher/latest/calculus-grapher_all.html',
    videoUrl: 'https://www.youtube.com/watch?v=WUvTyaaNkzM',
    docFormat: 'PDF',
    docUrl: 'https://static.buku.kemdikbud.go.id/content/pdf/bukuteks/kurikulum21/Matematika-BS-KLS-XII.pdf',
    contohSoalCatatan:
      'Contoh Soal Optimasi: Jumlah dua bilangan positif adalah 20. Tentukan hasil kali maksimumnya!\nJawab: P(x) = x(20 - x) = 20x - x² → P\'(x) = 20 - 2x = 0 → x = 10. Hasil kali maksimum = 10 × 10 = 100.',
    updatedAt: '2026-11-25T14:10:00.000Z',
  },
  {
    id: 'mat-xii-ind-1',
    kelas: 'Kelas XII',
    mataPelajaran: 'Bahasa Indonesia',
    bab: 'Bab 1: Teks Editorial & Karya Ilmiah',
    judul: 'Struktur Argumentasi Tajuk Rencana & Fakta-Opini',
    isiMateri: `Teks editorial (tajuk rencana) merupakan artikel pokok dalam surat kabar atau media berita yang merepresentasikan pandangan redaksi terhadap isu aktual yang tengah menjadi sorotan publik.\n\nStruktur utama teks editorial:\n1. Pengenalan Isu (Tesis): Penyajian topik aktual yang menjadi bahan perdebatan.\n2. Penyampaian Argumen: Pembahasan logis berisi data fakta empiris, kutipan ahli, dan alasan pendukung sikap redaksi.\n3. Penegasan Ulang (Simpulan/Rekomendasi): Saran solusi atau harapan kepada pihak terkait.\n\nMembedakan kalimat fakta (dapat diverifikasi objektif dengan angka/tanggal/peristiwa) dan kalimat opini (penilaian, saran, prediksi) adalah kunci literasi kritis.`,
    ringkasan:
      'Teks editorial tersusun atas pengenalan isu, argumentasi berbasis fakta, dan rekomendasi solusi untuk membentuk opini publik yang bertanggung jawab.',
    htmlMediaUrl: 'https://kbbi.kemdikbud.go.id/',
    videoUrl: 'https://www.youtube.com/watch?v=Q5qL9bD8hJg',
    docFormat: 'DOC',
    docUrl: 'https://docs.google.com/document/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/preview',
    contohSoalCatatan:
      'Latihan Identifikasi:\nFakta: "Tingkat literasi digital siswa meningkat 14% pada semester genap 2026."\nOpini: "Sekolah sebaiknya memperluas akses simulasi interaktif di setiap laboratorium."',
    updatedAt: '2026-11-26T16:00:00.000Z',
  },
];
