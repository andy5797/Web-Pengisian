import { LmsProgress, LmsUnit } from '../types/gtk';

export const LMS_UNITS: LmsUnit[] = [
  {
    id: 'unit-1-profil',
    nomor: 'Modul 1',
    judul: 'Orientasi Ruang GTK & Validasi Biodata Kepegawaian',
    deskripsi:
      'Memahami sinkronisasi data Dapodik, akun belajar.id, serta melengkapi profil identitas dan riwayat kepegawaian GTK.',
    kategori: 'Orientasi & Profil',
    estimasiWaktu: '25 menit',
    pelajaran: [
      {
        id: 'u1-materi-1',
        unitId: 'unit-1-profil',
        kode: '1.1',
        judul: 'Alur Sinkronisasi Data GTK, Dapodik, & Akun belajar.id',
        tipe: 'materi',
        durasiMenit: 8,
        ringkasan:
          'Pelajari bagaimana data identitas guru terhubung antara Dapodik satuan pendidikan, BKN/SIMPKB, dan portal Ruang GTK.',
        poinMateri: [
          'Pastikan NIK (16 digit), NUPTK (16 digit), dan NIP/NIPPPK (18 digit) sesuai dengan kartu identitas dan SK pengangkatan terbaru.',
          'Akun belajar.id (@guru.jenjang.belajar.id atau @admin.jenjang.belajar.id) menjadi kunci akses tunggal untuk pengelolaan kinerja dan pelatihan mandiri.',
          'Perubahan data pokok seperti satuan pendidikan induk (NPSN) dan beban mengajar (JP/minggu) wajib selaras dengan SK Pembagian Tugas sekolah.',
        ],
        contohPraktik:
          'Sebelum mengajukan SKP semester baru, periksa kesesuaian pangkat/golongan dan jabatan fungsional agar koefisien angka kredit dan rekomendasi indikator Rapor Pendidikan tampil akurat.',
      },
      {
        id: 'u1-kuis-1',
        unitId: 'unit-1-profil',
        kode: '1.2',
        judul: 'Kuis Pemahaman: Validasi Data Pokok GTK',
        tipe: 'kuis',
        durasiMenit: 5,
        ringkasan: 'Uji pemahaman singkat sebelum mengisi formulir biodata kepegawaian.',
        pertanyaanKuis: [
          {
            id: 'q1-1',
            pertanyaan: 'Akun resmi apa yang digunakan sebagai identitas masuk utama di portal Ruang GTK?',
            opsi: [
              'Akun email pribadi bebas',
              'Akun belajar.id yang diterbitkan Kemendikdasmen',
              'Nomor WhatsApp tanpa verifikasi',
              'Akun media sosial sekolah',
            ],
            jawabanBenarIndex: 1,
            pembahasan: 'Portal Ruang GTK terintegrasi dengan Single Sign-On akun belajar.id.',
          },
          {
            id: 'q1-2',
            pertanyaan: 'Berapa jumlah digit standar untuk NPSN Satuan Pendidikan dan NIK GTK?',
            opsi: [
              'NPSN 6 digit dan NIK 12 digit',
              'NPSN 8 digit dan NIK 16 digit',
              'NPSN 10 digit dan NIK 18 digit',
              'Keduanya 16 digit',
            ],
            jawabanBenarIndex: 1,
            pembahasan: 'NPSN terdiri dari 8 digit angka, sedangkan NIK terdiri dari 16 digit angka.',
          },
        ],
      },
      {
        id: 'u1-tugas-1',
        unitId: 'unit-1-profil',
        kode: '1.3',
        judul: 'Tugas Praktik: Pengisian Data Diri & Kepegawaian GTK',
        tipe: 'tugas-data',
        durasiMenit: 12,
        ringkasan:
          'Lengkapi seluruh kolom identitas pribadi, akun belajar.id, unit kerja, serta riwayat pendidikan & sertifikasi pendidik.',
        formKey: 'biodata',
      },
    ],
  },
  {
    id: 'unit-2-praktik',
    nomor: 'Modul 2',
    judul: 'Praktik Kinerja & Siklus Observasi Pembelajaran',
    deskripsi:
      'Menentukan 1 fokus indikator Rapor Pendidikan, menyusun persiapan observasi kelas, dan merancang tindak lanjut.',
    kategori: 'Praktik Pembelajaran',
    estimasiWaktu: '35 menit',
    pelajaran: [
      {
        id: 'u2-materi-1',
        unitId: 'unit-2-praktik',
        kode: '2.1',
        judul: 'Memilih Indikator Rapor Pendidikan & Fokus Perilaku',
        tipe: 'materi',
        durasiMenit: 10,
        ringkasan:
          'Pahami 8 indikator praktik pembelajaran (Manajemen Kelas, Dukungan Psikologis, dan Metode Pembelajaran) dalam Ruang GTK.',
        poinMateri: [
          'Dalam satu semester, guru cukup memilih 1 indikator prioritas berdasarkan rekomendasi Rapor Pendidikan satuan pendidikan.',
          'Pilih 1 hingga 3 fokus perilaku spesifik yang akan diamati Kepala Sekolah atau observer saat praktik mengajar berlangsung.',
          'Penilaian observasi berfokus pada upaya refleksi dan perbaikan proses belajar, bukan sekadar kesempurnaan administratif.',
        ],
        contohPraktik:
          'Jika kelas masih didominasi ceramah satu arah, pilih indikator "Aktivitas Interaktif" dengan fokus perilaku memfasilitasi diskusi kelompok yang memberi peran pada semua peserta didik.',
      },
      {
        id: 'u2-kuis-1',
        unitId: 'unit-2-praktik',
        kode: '2.2',
        judul: 'Kuis Pemahaman: Siklus Observasi Kelas',
        tipe: 'kuis',
        durasiMenit: 5,
        ringkasan: 'Cek pemahaman mengenai alur pra-observasi, observasi, dan tindak lanjut.',
        pertanyaanKuis: [
          {
            id: 'q2-1',
            pertanyaan: 'Berapa jumlah indikator Rapor Pendidikan utama yang dipilih guru dalam Praktik Kinerja per semester?',
            opsi: [
              'Semua 8 indikator sekaligus',
              'Tepat 1 indikator prioritas',
              'Minimal 4 indikator',
              'Tidak perlu memilih indikator',
            ],
            jawabanBenarIndex: 1,
            pembahasan: 'Guru memilih 1 indikator prioritas agar peningkatan praktik pembelajaran lebih terfokus dan mendalam.',
          },
          {
            id: 'q2-2',
            pertanyaan: 'Dokumen apa yang dilampirkan pada tahap Persiapan Observasi Kelas?',
            opsi: [
              'Daftar nilai rapor akhir tahun',
              'Modul Ajar atau RPP yang akan digunakan saat observasi',
              'Kuitansi pembelian alat tulis',
              'Surat keterangan sehat',
            ],
            jawabanBenarIndex: 1,
            pembahasan: 'Pada tahap pra-observasi, guru mengunggah Modul Ajar / RPP untuk ditelaah bersama observer.',
          },
        ],
      },
      {
        id: 'u2-tugas-1',
        unitId: 'unit-2-praktik',
        kode: '2.3',
        judul: 'Tugas Praktik: Perencanaan, Jadwal Observasi & Refleksi',
        tipe: 'tugas-data',
        durasiMenit: 20,
        ringkasan:
          'Pilih indikator Rapor Pendidikan, fokus perilaku, jadwalkan observasi kelas, unggah Modul Ajar, dan isi rencana tindak lanjut.',
        formKey: 'praktik-kinerja',
      },
    ],
  },
  {
    id: 'unit-3-kompetensi',
    nomor: 'Modul 3',
    judul: 'Pelatihan Mandiri & Pengembangan Kompetensi (32 Poin)',
    deskripsi:
      'Pelajari topik unggulan Kurikulum Merdeka, selesaikan post-test & aksi nyata, lalu susun RHK Pengembangan Kompetensi.',
    kategori: 'Pelatihan Mandiri',
    estimasiWaktu: '45 menit',
    poinRhk: 8,
    pelajaran: [
      {
        id: 'u3-materi-1',
        unitId: 'unit-3-kompetensi',
        kode: '3.1',
        judul: 'Topik Pelatihan: Pembelajaran Terdiferensiasi & Asesmen Awal',
        tipe: 'materi',
        durasiMenit: 12,
        ringkasan:
          'Materi pelatihan mandiri Ruang GTK tentang pemetaan kesiapan belajar siswa dan penyusunan pembelajaran terdiferensiasi.',
        poinMateri: [
          'Asesmen awal (diagnostik) bertujuan memetakan kesiapan, minat, dan profil belajar peserta didik sebelum materi inti dimulai.',
          'Diferensiasi dapat diterapkan pada tiga aspek: konten materi, proses aktivitas belajar, serta produk unjuk kerja siswa.',
          'Setiap topik pelatihan mandiri yang dituntaskan hingga Aksi Nyata memperoleh bobot 8 poin pada RHK Pengembangan Kompetensi.',
        ],
        contohPraktik:
          'Pada pelajaran IPAS kelas V, guru menyediakan teks bacaan bergambar dan kartu eksperimen sederhana agar siswa dengan gaya belajar visual maupun kinestetik tetap mencapai tujuan belajar yang sama.',
      },
      {
        id: 'u3-kuis-1',
        unitId: 'unit-3-kompetensi',
        kode: '3.2',
        judul: 'Post-Test Topik: Pembelajaran Terdiferensiasi',
        tipe: 'kuis',
        durasiMenit: 8,
        ringkasan: 'Selesaikan post-test dengan skor minimal 70% untuk menguasai topik pelatihan mandiri ini.',
        pertanyaanKuis: [
          {
            id: 'q3-1',
            pertanyaan: 'Berapa target minimal poin Pengembangan Kompetensi per semester yang diharapkan dalam Pengelolaan Kinerja?',
            opsi: ['16 Poin', '24 Poin', '32 Poin', '64 Poin'],
            jawabanBenarIndex: 2,
            pembahasan: 'Ekspektasi minimal pengembangan kompetensi per semester adalah 32 poin.',
          },
          {
            id: 'q3-2',
            pertanyaan: 'Berikut ini yang merupakan tiga strategi utama pembelajaran terdiferensiasi adalah...',
            opsi: [
              'Diferensiasi ruangan, seragam, dan jam masuk',
              'Diferensiasi konten, proses, dan produk',
              'Diferensiasi nilai KKM untuk setiap siswa',
              'Diferensiasi buku paket dan kurikulum',
            ],
            jawabanBenarIndex: 1,
            pembahasan: 'Pembelajaran terdiferensiasi mencakup penyesuaian pada konten, proses, dan produk belajar.',
          },
          {
            id: 'q3-3',
            pertanyaan: 'Berapa bobot poin RHK untuk 1 sertifikat topik Pelatihan Mandiri Ruang GTK?',
            opsi: ['2 Poin', '4 Poin', '8 Poin', '16 Poin'],
            jawabanBenarIndex: 2,
            pembahasan: 'Peran sebagai peserta pelatihan mandiri bernilai 8 poin per kegiatan/sertifikat.',
          },
        ],
      },
      {
        id: 'u3-aksi-1',
        unitId: 'unit-3-kompetensi',
        kode: '3.3',
        judul: 'Aksi Nyata: Unggah Dokumentasi Praktik Diferensiasi',
        tipe: 'aksi-nyata',
        durasiMenit: 10,
        ringkasan:
          'Tuliskan refleksi penerapan aksi nyata di kelas dan unggah bukti dokumentasi/sertifikat untuk klaim poin kompetensi.',
        poinKompetensi: 8,
      },
      {
        id: 'u3-tugas-1',
        unitId: 'unit-3-kompetensi',
        kode: '3.4',
        judul: 'Tugas Praktik: Penyusunan RHK Pengembangan Kompetensi (32 Poin)',
        tipe: 'tugas-data',
        durasiMenit: 15,
        ringkasan:
          'Tambahkan daftar RHK pilihan Anda hingga mencapai minimal 32 poin dan unggah bukti dukung masing-masing.',
        formKey: 'pengembangan-kompetensi',
      },
    ],
  },
  {
    id: 'unit-4-perilaku',
    nomor: 'Modul 4',
    judul: 'Tugas Tambahan & Internalisasi Perilaku Kerja BerAKHLAK',
    deskripsi:
      'Memahami penerapan 7 nilai dasar ASN BerAKHLAK di sekolah serta mendata SK Tugas Tambahan resmi.',
    kategori: 'Perilaku & Tugas',
    estimasiWaktu: '25 menit',
    pelajaran: [
      {
        id: 'u4-materi-1',
        unitId: 'unit-4-perilaku',
        kode: '4.1',
        judul: 'Panduan 7 Nilai Dasar BerAKHLAK bagi Guru & Tendik',
        tipe: 'materi',
        durasiMenit: 8,
        ringkasan:
          'Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif dalam keseharian sekolah.',
        poinMateri: [
          'Setiap guru memilih satu fokus indikator perilaku dan perwujudannya pada masing-masing dari 7 aspek BerAKHLAK.',
          'Tugas tambahan seperti Wali Kelas, Koordinator P5, Pembina Ekstrakurikuler, atau Kepala Perpustakaan perlu dilampiri SK resmi.',
          'Penilaian perilaku kerja dilakukan oleh Kepala Sekolah melalui observasi keseharian dan umpan balik warga satuan pendidikan.',
        ],
      },
      {
        id: 'u4-tugas-1',
        unitId: 'unit-4-perilaku',
        kode: '4.2',
        judul: 'Tugas Praktik: Pencatatan SK Tugas Tambahan Sekolah',
        tipe: 'tugas-data',
        durasiMenit: 8,
        ringkasan: 'Input nomor SK, tanggal SK, dan lampiran tugas tambahan yang Anda emban.',
        formKey: 'tugas-tambahan',
      },
      {
        id: 'u4-tugas-2',
        unitId: 'unit-4-perilaku',
        kode: '4.3',
        judul: 'Tugas Praktik: Penetapan Fokus 7 Aspek BerAKHLAK',
        tipe: 'tugas-data',
        durasiMenit: 9,
        ringkasan: 'Pilih indikator fokus dan perwujudan perilaku kerja untuk ketujuh nilai BerAKHLAK.',
        formKey: 'perilaku-kerja',
      },
    ],
  },
  {
    id: 'unit-5-evaluasi',
    nomor: 'Modul 5',
    judul: 'Asesmen Akhir, Berkas Wajib & Pengajuan Rekap SKP',
    deskripsi:
      'Melengkapi dokumen wajib satuan pendidikan, menyelesaikan evaluasi akhir LMS, dan mencetak Rekap SKP & Sertifikat.',
    kategori: 'Evaluasi Akhir',
    estimasiWaktu: '20 menit',
    pelajaran: [
      {
        id: 'u5-tugas-1',
        unitId: 'unit-5-evaluasi',
        kode: '5.1',
        judul: 'Tugas Akhir: Unggah Berkas Bukti Dukung & Finalisasi SKP',
        tipe: 'tugas-data',
        durasiMenit: 12,
        ringkasan:
          'Unggah KSP, Modul Ajar, Daftar Hadir, SK Pembagian Tugas, lalu ajukan dan cetak Rekap SKP Ruang GTK.',
        formKey: 'dokumen-wajib',
      },
      {
        id: 'u5-kuis-1',
        unitId: 'unit-5-evaluasi',
        kode: '5.2',
        judul: 'Evaluasi Akhir Pengelolaan Kinerja GTK',
        tipe: 'kuis',
        durasiMenit: 8,
        ringkasan: 'Kuis evaluasi akhir sebelum mengunduh sertifikat penyelesaian LMS.',
        pertanyaanKuis: [
          {
            id: 'q5-1',
            pertanyaan: 'Manakah dokumen berikut yang termasuk dokumen wajib tingkat satuan pendidikan dalam Ruang GTK?',
            opsi: [
              'Kurikulum Satuan Pendidikan (KSP/KOSP) dan Daftar Hadir Kelas',
              'Kartu Keluarga peserta didik',
              'Bukti pembayaran listrik pribadi guru',
              'Sertifikat lomba tingkat RT',
            ],
            jawabanBenarIndex: 0,
            pembahasan: 'KSP/KOSP serta rekap kehadiran kelas merupakan dokumen operasional utama yang diverifikasi atasan.',
          },
          {
            id: 'q5-2',
            pertanyaan: 'Siapa yang melakukan persetujuan perencanaan kinerja dan observasi kelas guru di satuan pendidikan?',
            opsi: [
              'Peserta didik di kelas',
              'Kepala Sekolah sebagai Pejabat Penilai Kinerja',
              'Komite orang tua murid',
              'Penerbit buku pelajaran',
            ],
            jawabanBenarIndex: 1,
            pembahasan: 'Kepala Sekolah bertindak sebagai atasan langsung dan pejabat penilai kinerja guru.',
          },
        ],
      },
    ],
  },
];

export const ALL_LMS_LESSONS = LMS_UNITS.flatMap((u) => u.pelajaran);

export function createDefaultLmsProgress(prefill = false): LmsProgress {
  if (prefill) {
    return {
      completedLessonIds: ['u1-materi-1', 'u1-kuis-1', 'u2-materi-1', 'u3-materi-1'],
      quizScores: {
        'u1-kuis-1': {
          score: 100,
          passed: true,
          answers: { 'q1-1': 1, 'q1-2': 1 },
          attemptedAt: '2026-02-05T09:30:00.000Z',
        },
      },
      enrolledUnitIds: LMS_UNITS.map((u) => u.id),
      aksiNyataNotes: {
        'u3-aksi-1':
          'Telah melaksanakan asesmen diagnostik awal dan membagi kelompok belajar IPAS kelas V-B berdasarkan kesiapan membaca serta minat eksperimen.',
      },
      aksiNyataFiles: {
        'u3-aksi-1': {
          namaFile: 'Dokumentasi_Aksi_Nyata_Diferensiasi_Ratna.pdf',
          ukuranBytes: 1280400,
          tipeMime: 'application/pdf',
          tautanUrl: '',
          diunggahPada: '2026-02-22',
        },
      },
    };
  }
  return {
    completedLessonIds: [],
    quizScores: {},
    enrolledUnitIds: LMS_UNITS.map((u) => u.id),
    aksiNyataNotes: {},
    aksiNyataFiles: {},
  };
}
