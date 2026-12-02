import { GtkRecord, PerilakuKerjaItem, DokumenWajibItem } from '../types/gtk';
import { createDefaultLmsProgress } from './lmsCatalog';

export interface IndikatorPraktikOption {
  id: string;
  dimensi: 'Manajemen Kelas' | 'Dukungan Psikologis' | 'Metode Pembelajaran';
  judul: string;
  deskripsi: string;
  fokusPerilaku: string[];
}

export interface RhkKompetensiCatalogOption {
  id: string;
  judul: string;
  poin: number;
  buktiDukung: string;
  kategori: string;
}

export interface BerAkhlakCatalogOption {
  aspekId: string;
  namaAspek: string;
  ringkasan: string;
  indikatorPilihan: string[];
  perwujudanPilihan: string[];
}

export const PERIODE_OPTIONS = [
  'Semester 1 (Januari – Juni 2026)',
  'Semester 2 (Juli – Desember 2026)',
  'Semester 1 (Januari – Juni 2025)',
  'Semester 2 (Juli – Desember 2025)',
];

export const STATUS_KEPEGAWAIAN_OPTIONS = [
  'PNS',
  'PPPK',
  'Guru Tetap Yayasan (GTY)',
  'Guru Tidak Tetap / Honorer Daerah',
  'Tenaga Administrasi Sekolah (TAS)',
  'Pustakawan / Laboran',
];

export const PANGKAT_GOLONGAN_OPTIONS = [
  'III/a - Penata Muda',
  'III/b - Penata Muda Tingkat I',
  'III/c - Penata',
  'III/d - Penata Tingkat I',
  'IV/a - Pembina',
  'IV/b - Pembina Tingkat I',
  'IV/c - Pembina Utama Muda',
  'IX - Ahli Pertama (PPPK)',
  'X - Ahli Pertama (PPPK)',
  'XI - Ahli Muda (PPPK)',
  'Non-ASN / Tidak Ada Golongan',
];

export const JABATAN_FUNGSIONAL_OPTIONS = [
  'Guru Ahli Pertama',
  'Guru Ahli Muda',
  'Guru Ahli Madya',
  'Guru Ahli Utama',
  'Kepala Sekolah',
  'Wakil Kepala Sekolah',
  'Guru Kelas / Mata Pelajaran (Non-ASN)',
  'Tenaga Kependidikan',
];

export const JENJANG_OPTIONS = ['PAUD / TK', 'SD / MI', 'SMP / MTs', 'SMA / MA', 'SMK / MAK', 'SLB'];

export const PENDIDIKAN_TERAKHIR_OPTIONS = ['D3', 'D4 / S1', 'S2 (Magister)', 'S3 (Doktor)'];

export const AGAMA_OPTIONS = ['Islam', 'Kristen Protestan', 'Katolik', 'Hindu', 'Buddha', 'Konghucu'];

export const INDIKATOR_PRAKTIK_KINERJA: IndikatorPraktikOption[] = [
  {
    id: 'keteraturan-suasana-kelas',
    dimensi: 'Manajemen Kelas',
    judul: 'Keteraturan Suasana Kelas',
    deskripsi: 'Upaya membangun suasana kelas yang kondusif untuk proses belajar, dengan minimal gangguan yang mengalihkan perhatian peserta didik dari aktivitas belajar.',
    fokusPerilaku: [
      'Guru melakukan komunikasi positif untuk membangun suasana kelas yang kondusif',
      'Guru melakukan strategi pengelompokan untuk mengaktifkan keterlibatan peserta didik',
      'Guru membuat dan mengingatkan aturan atau kesepakatan kelas bersama peserta didik',
    ],
  },
  {
    id: 'penerapan-disiplin-positif',
    dimensi: 'Manajemen Kelas',
    judul: 'Penerapan Disiplin Positif',
    deskripsi: 'Upaya menerapkan prinsip disiplin positif untuk mengelola perilaku dan kebiasaan kelas yang disepakati bersama agar peserta didik sadar dan bertanggung jawab.',
    fokusPerilaku: [
      'Guru melakukan refleksi dinamika kelas untuk menerapkan kesepakatan kelas',
      'Guru melakukan penguatan positif terhadap perilaku yang sesuai atau mendukung kesepakatan kelas',
      'Guru memfasilitasi peserta didik menyadari konsekuensi dan memperbaiki perilaku melanggarnya (restitusi)',
    ],
  },
  {
    id: 'ekspektasi-peserta-didik',
    dimensi: 'Dukungan Psikologis',
    judul: 'Ekspektasi pada Peserta Didik',
    deskripsi: 'Upaya mengomunikasikan ekspektasi tinggi terhadap seluruh peserta didik untuk menumbuhkan motivasi belajar intrinsik.',
    fokusPerilaku: [
      'Guru mengomunikasikan harapannya yang tinggi terhadap masa depan seluruh peserta didiknya',
      'Guru mengomunikasikan harapan positif terhadap semua peserta didik secara setara dan tanpa diskriminasi',
      'Guru memberikan tantangan yang bermakna disertai motivasi untuk mencapainya',
    ],
  },
  {
    id: 'perhatian-dan-kepedulian',
    dimensi: 'Dukungan Psikologis',
    judul: 'Perhatian dan Kepedulian',
    deskripsi: 'Upaya memberikan perhatian dan dukungan yang sesuai dengan kebutuhan belajar setiap peserta didik secara empatik.',
    fokusPerilaku: [
      'Guru menunjukkan empati untuk mendapatkan pemahaman utuh tentang peserta didik',
      'Guru menunjukkan pemahaman terhadap kebutuhan, kondisi, dan karakteristik peserta didik',
      'Guru mengakui dan menghargai usaha yang ditunjukkan peserta didik',
    ],
  },
  {
    id: 'umpan-balik-konstruktif',
    dimensi: 'Dukungan Psikologis',
    judul: 'Umpan Balik Konstruktif',
    deskripsi: 'Penyampaian informasi mengenai proses dan hasil belajar untuk memandu peserta didik melakukan perbaikan yang terarah.',
    fokusPerilaku: [
      'Guru memberikan umpan balik spesifik dan berorientasi tujuan',
      'Guru memberikan umpan balik yang fokus pada proses atau usaha peserta didik',
      'Guru menunjukkan kesediaan mendiskusikan umpan balik dengan peserta didik',
    ],
  },
  {
    id: 'instruksi-adaptif',
    dimensi: 'Metode Pembelajaran',
    judul: 'Instruksi yang Adaptif',
    deskripsi: 'Penyesuaian praktik pembelajaran sebagai respon terhadap umpan balik dan tingkat pemahaman peserta didik.',
    fokusPerilaku: [
      'Guru melakukan strategi pembelajaran yang responsif terhadap peserta didik',
      'Guru melakukan penyesuaian pembelajaran mengacu kondisi, kebutuhan, dan karakteristik peserta didik',
      'Guru merefleksikan praktik pembelajaran yang melibatkan peserta didik',
    ],
  },
  {
    id: 'instruksi-pembelajaran',
    dimensi: 'Metode Pembelajaran',
    judul: 'Instruksi Pembelajaran',
    deskripsi: 'Penjelasan terstruktur mengenai konsep dan aktivitas belajar disertai contoh yang relevan agar mudah dipahami.',
    fokusPerilaku: [
      'Guru memberikan penjelasan yang mudah sesuai pemahaman awal peserta didik',
      'Guru memberikan contoh yang kontekstual dan relevan dengan keseharian peserta didik',
      'Guru menyampaikan penjelasan secara terstruktur dan logis',
    ],
  },
  {
    id: 'aktivitas-interaktif',
    dimensi: 'Metode Pembelajaran',
    judul: 'Aktivitas Interaktif',
    deskripsi: 'Upaya memfasilitasi kolaborasi dan komunikasi aktif antarpeserta didik untuk meningkatkan efektivitas pembelajaran.',
    fokusPerilaku: [
      'Guru memfasilitasi kegiatan pembelajaran yang memberi peran pada semua peserta didik',
      'Guru mengajukan pertanyaan yang menstimulasi proses diskusi dan berpikir kritis',
      'Guru memfasilitasi terjadinya diskusi kelompok yang interaktif, kritis, dan inklusif',
    ],
  },
];

export const KATALOG_RHK_KOMPETENSI: RhkKompetensiCatalogOption[] = [
  {
    id: 'rhk-pelatihan-mandiri',
    judul: 'Meningkatnya kompetensi melalui peran sebagai Peserta pelatihan mandiri sesuai model kompetensi Guru, Kepala Sekolah, dan/atau Pengawas Sekolah',
    poin: 8,
    buktiDukung: 'Sertifikat Topik Pelatihan Mandiri Ruang GTK',
    kategori: 'Pelatihan Mandiri',
  },
  {
    id: 'rhk-observasi-sejawat',
    judul: 'Meningkatnya kompetensi melalui peran sebagai Partisipan observasi praktik pembelajaran (persiapan, pelaksanaan, dan diskusi tindak lanjut) bersama rekan sejawat',
    poin: 8,
    buktiDukung: 'Laporan Observasi Rekan Sejawat',
    kategori: 'Observasi & Refleksi',
  },
  {
    id: 'rhk-penggerak-kombel',
    judul: 'Meningkatnya kompetensi melalui peran sebagai Penggerak komunitas belajar dengan mengadakan minimal 3 kegiatan berbagi praktik baik',
    poin: 36,
    buktiDukung: 'Sertifikat / Surat Keterangan Penggerak Kombel & Daftar Hadir',
    kategori: 'Komunitas Belajar',
  },
  {
    id: 'rhk-narasumber-praktik-baik',
    judul: 'Meningkatnya kompetensi melalui peran sebagai Narasumber berbagi praktik baik dalam kegiatan yang terkait implementasi Kurikulum Merdeka dan/atau Perencanaan Berbasis Data',
    poin: 8,
    buktiDukung: 'Sertifikat Narasumber / Surat Tugas',
    kategori: 'Berbagi Praktik Baik',
  },
  {
    id: 'rhk-peserta-praktik-baik',
    judul: 'Meningkatnya kompetensi melalui peran sebagai Peserta berbagi praktik baik yang diselenggarakan komunitas belajar',
    poin: 4,
    buktiDukung: 'Sertifikat Peserta Kegiatan Komunitas Belajar',
    kategori: 'Komunitas Belajar',
  },
  {
    id: 'rhk-peserta-seminar',
    judul: 'Meningkatnya kompetensi melalui peran sebagai Peserta kegiatan seminar, lokakarya, konferensi, simposium, dan/atau studi banding lapangan yang diselenggarakan di bidang pendidikan',
    poin: 4,
    buktiDukung: 'Sertifikat Seminar / Lokakarya',
    kategori: 'Pengembangan Diri',
  },
  {
    id: 'rhk-coaching-mentoring',
    judul: 'Meningkatnya kompetensi melalui peran sebagai Coach, mentor, fasilitator, dan/atau pengajar praktik dalam kegiatan pengembangan kompetensi kepada Guru, Kepala Sekolah, dan/atau Pengawas Sekolah',
    poin: 12,
    buktiDukung: 'Surat Tugas / Sertifikat Coach atau Pengajar Praktik',
    kategori: 'Pendampingan',
  },
  {
    id: 'rhk-penelaah-aksi-nyata',
    judul: 'Meningkatnya kompetensi melalui peran sebagai Penelaah aksi nyata sejawat yang dihasilkan Guru dan/atau Kepala Sekolah lain',
    poin: 6,
    buktiDukung: 'Laporan Hasil Telaah Aksi Nyata',
    kategori: 'Kontribusi Konten',
  },
  {
    id: 'rhk-penyusun-cerita-praktik',
    judul: 'Meningkatnya kompetensi melalui peran sebagai Penyusun cerita praktik yang dapat dibagikan kepada Guru dan/atau Kepala Sekolah lain',
    poin: 12,
    buktiDukung: 'Bukti Karya Cerita Praktik Terbit di Ruang GTK',
    kategori: 'Kontribusi Konten',
  },
  {
    id: 'rhk-penyusun-perangkat-ajar',
    judul: 'Meningkatnya kompetensi melalui peran sebagai Penyusun perangkat ajar yang dapat dibagikan kepada Guru dan/atau Kepala Sekolah lain',
    poin: 24,
    buktiDukung: 'Perangkat Ajar Terkurasi dan Terbit di Ruang GTK',
    kategori: 'Kontribusi Konten',
  },
  {
    id: 'rhk-peraih-pengakuan',
    judul: 'Meningkatnya kompetensi melalui peran sebagai Peraih pengakuan atau penghargaan terhadap kompetensi dan kinerjanya dalam berbagai wadah atau ajang',
    poin: 12,
    buktiDukung: 'Piagam / Sertifikat Penghargaan Resmi',
    kategori: 'Prestasi',
  },
];

export const TUGAS_TAMBAHAN_OPTIONS = [
  'Wali Kelas',
  'Wakil Kepala Sekolah',
  'Pembina OSIS / Ekstrakurikuler',
  'Kepala Perpustakaan',
  'Kepala Laboratorium / Bengkel',
  'Koordinator Proyek Penguatan Profil Pelajar Pancasila (P5)',
  'Guru Piket',
  'Ketua Program Keahlian / Kompetensi Keahlian',
  'Tim Pencegahan dan Penanganan Kekerasan (TPPK)',
  'Bendahara BOS / Pengelola Dana Sekolah',
  'Operator Dapodik / Sistem Informasi Sekolah',
  'Guru Pembimbing Khusus (Pendidikan Inklusif)',
];

export const BERAKHLAK_CATALOG: BerAkhlakCatalogOption[] = [
  {
    aspekId: 'berorientasi-pelayanan',
    namaAspek: 'Berorientasi Pelayanan',
    ringkasan: 'Komitmen memberikan pelayanan prima demi kepuasan peserta didik, orang tua, dan masyarakat.',
    indikatorPilihan: [
      'Memahami dan memenuhi kebutuhan peserta didik, orang tua, dan warga satuan pendidikan',
      'Ramah, cekatan, solutif, dan dapat diandalkan dalam memberikan layanan pendidikan',
      'Melakukan perbaikan tiada henti terhadap mutu layanan pembelajaran',
    ],
    perwujudanPilihan: [
      'Mengidentifikasi kebutuhan belajar peserta didik melalui asesmen diagnostik berkala',
      'Menyapa dan merespon pertanyaan orang tua/wali murid dengan santun dan solutif',
      'Menyediakan waktu konsultasi belajar tambahan bagi peserta didik yang membutuhkan',
    ],
  },
  {
    aspekId: 'akuntabel',
    namaAspek: 'Akuntabel',
    ringkasan: 'Bertanggung jawab atas kepercayaan yang diberikan dalam pelaksanaan tugas dan pelaporan.',
    indikatorPilihan: [
      'Melaksanakan tugas dengan jujur, bertanggung jawab, cermat, disiplin, dan berintegritas tinggi',
      'Menggunakan kekayaan dan barang milik negara/sekolah secara bertanggung jawab, efektif, dan efisien',
      'Tidak menyalahgunakan kewenangan jabatan dalam penilaian maupun administrasi',
    ],
    perwujudanPilihan: [
      'Menyusun dan melaporkan penilaian hasil belajar secara objektif sesuai rubrik',
      'Hadir tepat waktu dan menuntaskan administrasi pembelajaran sesuai jadwal sekolah',
      'Merawat serta memanfaatkan sarana prasarana sekolah sesuai peruntukannya',
    ],
  },
  {
    aspekId: 'kompeten',
    namaAspek: 'Kompeten',
    ringkasan: 'Terus belajar dan mengembangkan kapabilitas pedagogik, profesional, sosial, dan kepribadian.',
    indikatorPilihan: [
      'Meningkatkan kompetensi diri untuk menjawab tantangan pembelajaran yang selalu berubah',
      'Membantu rekan sejawat dan peserta didik lain untuk belajar',
      'Melaksanakan tugas pembelajaran dengan kualitas terbaik',
    ],
    perwujudanPilihan: [
      'Mengikuti pelatihan mandiri, lokakarya, atau komunitas belajar secara aktif',
      'Berbagi perangkat ajar dan praktik baik pembelajaran kepada rekan guru',
      'Menyusun modul ajar terdiferensiasi sesuai kebutuhan kelas',
    ],
  },
  {
    aspekId: 'harmonis',
    namaAspek: 'Harmonis',
    ringkasan: 'Saling peduli dan menghargai perbedaan di lingkungan satuan pendidikan.',
    indikatorPilihan: [
      'Menghargai setiap warga sekolah apa pun latar belakangnya',
      'Suka menolong rekan kerja dan peserta didik yang mengalami kesulitan',
      'Membangun lingkungan kerja dan belajar yang kondusif dan aman',
    ],
    perwujudanPilihan: [
      'Menumbuhkan budaya anti-perundungan dan saling menghormati keberagaman di kelas',
      'Membantu rekan guru yang mengalami kendala teknis atau persiapan pembelajaran',
      'Menjaga komunikasi terbuka yang menyejukkan dalam rapat dewan guru',
    ],
  },
  {
    aspekId: 'loyal',
    namaAspek: 'Loyal',
    ringkasan: 'Berdedikasi dan mengutamakan kepentingan peserta didik, satuan pendidikan, dan negara.',
    indikatorPilihan: [
      'Memegang teguh ideologi Pancasila, UUD 1945, serta kebijakan pendidikan nasional',
      'Menjaga nama baik sesama GTK, peserta didik, pimpinan, dan instansi pendidikan',
      'Menjaga kerahasiaan data pribadi peserta didik dan dokumen kedinasan',
    ],
    perwujudanPilihan: [
      'Mengamalkan nilai-nilai Profil Pelajar Pancasila dalam kegiatan intrakurikuler dan kokurikuler',
      'Melindungi kerahasiaan data konseling dan capaian akademik peserta didik',
      'Mendukung program prioritas peningkatan mutu satuan pendidikan',
    ],
  },
  {
    aspekId: 'adaptif',
    namaAspek: 'Adaptif',
    ringkasan: 'Terus berinovasi dan antusias dalam menggerakkan ataupun menghadapi perubahan kurikulum dan teknologi.',
    indikatorPilihan: [
      'Cepat menyesuaikan diri menghadapi perubahan kurikulum dan metode pembelajaran',
      'Terus berinovasi dan mengembangkan kreativitas media ajar',
      'Bertindak proaktif dalam mengatasi hambatan belajar di kelas',
    ],
    perwujudanPilihan: [
      'Memanfaatkan teknologi digital dan media interaktif dalam proses pembelajaran',
      'Menyesuaikan strategi mengajar berdasarkan hasil refleksi dan umpan balik siswa',
      'Menginisiasi metode evaluasi formatif yang lebih variatif',
    ],
  },
  {
    aspekId: 'kolaboratif',
    namaAspek: 'Kolaboratif',
    ringkasan: 'Membangun kerja sama yang sinergis dengan rekan sejawat, orang tua, dan pemangku kepentingan.',
    indikatorPilihan: [
      'Memberi kesempatan kepada berbagai pihak untuk berkontribusi dalam ekosistem sekolah',
      'Terbuka dalam bekerja sama untuk menghasilkan nilai tambah bagi pembelajaran siswa',
      'Menggerakkan pemanfaatan berbagai sumber daya untuk tujuan pendidikan bersama',
    ],
    perwujudanPilihan: [
      'Berkolaborasi dengan guru lintas mata pelajaran dalam proyek P5',
      'Melibatkan orang tua dan komite sekolah secara aktif dalam program pendampingan siswa',
      'Aktif berdiskusi dalam komunitas belajar (MGMP / KKG / Kombel Sekolah)',
    ],
  },
];

export function createDefaultPerilakuKerja(prefill = false): PerilakuKerjaItem[] {
  return BERAKHLAK_CATALOG.map((item) => ({
    aspekId: item.aspekId,
    namaAspek: item.namaAspek,
    indikatorTerpilih: prefill ? item.indikatorPilihan[0] : '',
    perwujudanTerpilih: prefill ? item.perwujudanPilihan[0] : '',
    catatanPenerapan: prefill ? `Diterapkan secara konsisten pada pembelajaran dan kegiatan komunitas sekolah.` : '',
  }));
}

export function createDefaultDokumenWajib(prefill = false): DokumenWajibItem[] {
  return [
    {
      id: 'doc-ksp',
      namaDokumen: 'Kurikulum Satuan Pendidikan (KSP / KOSP)',
      kategori: 'Kurikulum',
      wajib: true,
      deskripsi: 'Dokumen operasional kurikulum tingkat satuan pendidikan yang disahkan Kepala Sekolah.',
      status: prefill ? 'selesai' : 'belum',
      lampiran: prefill
        ? {
            namaFile: 'KSP_SDN01_Menteng_2026.pdf',
            ukuranBytes: 2450800,
            tipeMime: 'application/pdf',
            tautanUrl: 'https://drive.google.com/file/d/contoh-ksp-2026',
            diunggahPada: '2026-02-10',
          }
        : null,
    },
    {
      id: 'doc-modul-ajar',
      namaDokumen: 'Perangkat Pembelajaran / Modul Ajar (RPP)',
      kategori: 'Pembelajaran',
      wajib: true,
      deskripsi: 'Rangkaian modul ajar atau rencana pelaksanaan pembelajaran selama 1 semester.',
      status: prefill ? 'selesai' : 'belum',
      lampiran: prefill
        ? {
            namaFile: 'Modul_Ajar_IPAS_Kelas5_Semester1.pdf',
            ukuranBytes: 1840120,
            tipeMime: 'application/pdf',
            tautanUrl: 'https://drive.google.com/file/d/contoh-modul-ajar',
            diunggahPada: '2026-02-14',
          }
        : null,
    },
    {
      id: 'doc-kehadiran',
      namaDokumen: 'Daftar Hadir & Jurnal Mengajar Kelas',
      kategori: 'Kehadiran',
      wajib: true,
      deskripsi: 'Rekapitulasi kehadiran guru di kelas dan jurnal pelaksanaan pembelajaran.',
      status: prefill ? 'proses' : 'belum',
      lampiran: null,
    },
    {
      id: 'doc-sk-pembagian-tugas',
      namaDokumen: 'SK Pembagian Tugas Mengajar Semester Berjalan',
      kategori: 'Kepegawaian',
      wajib: true,
      deskripsi: 'Surat Keputusan Kepala Sekolah tentang pembagian beban mengajar dan tugas tambahan.',
      status: prefill ? 'selesai' : 'belum',
      lampiran: prefill
        ? {
            namaFile: 'SK_Pembagian_Tugas_Genap_2026.pdf',
            ukuranBytes: 912340,
            tipeMime: 'application/pdf',
            tautanUrl: '',
            diunggahPada: '2026-01-18',
          }
        : null,
    },
  ];
}

export function createSampleGtkRecord(): GtkRecord {
  return {
    id: 'gtk-sample-1',
    periodeAktif: 'Semester 1 (Januari – Juni 2026)',
    statusPengajuan: 'draf',
    terakhirDisimpan: '2026-12-01T19:45:00.000Z',
    biodata: {
      fotoUrl: '/src/assets/images/avatar_guru_indonesia_1796185053375.jpg',
      namaLengkap: 'Ratna Dewi Kusuma',
      gelarDepan: '',
      gelarBelakang: 'S.Pd., M.Pd.',
      nik: '3171024805890004',
      nuptk: '4850767668210012',
      nip: '198905182015032004',
      tempatLahir: 'Yogyakarta',
      tanggalLahir: '1989-05-18',
      jenisKelamin: 'Perempuan',
      agama: 'Islam',
      alamatDomisili: 'Jl. Cikini Raya No. 42, Menteng, Jakarta Pusat',
      emailBelajarId: 'ratna.kusuma89@guru.sd.belajar.id',
      emailPribadi: 'ratna.dewikusuma@gmail.com',
      nomorTelepon: '081289451120',
      statusKepegawaian: 'PNS',
      pangkatGolongan: 'III/d - Penata Tingkat I',
      tmtPengangkatan: '2015-03-01',
      jabatanFungsional: 'Guru Ahli Muda',
      namaSatuanPendidikan: 'SDN 01 Menteng',
      npsn: '20100214',
      jenjang: 'SD / MI',
      kabupatenKota: 'Kota Jakarta Pusat',
      provinsi: 'DKI Jakarta',
      mataPelajaran: 'Guru Kelas V (IPAS & Matematika)',
      bebanMengajarJp: 24,
      pendidikanTerakhir: 'S2 (Magister)',
      programStudi: 'Pendidikan Dasar',
      perguruanTinggi: 'Universitas Negeri Jakarta',
      tahunLulus: '2021',
      statusSertifikasi: 'Sudah Sertifikasi',
      nrg: '180271920045',
      nomorSertifikatPendidik: '00201829104821',
    },
    praktikKinerja: {
      indikatorId: 'aktivitas-interaktif',
      fokusPerilakuTerpilih: [
        'Guru memfasilitasi kegiatan pembelajaran yang memberi peran pada semua peserta didik',
        'Guru mengajukan pertanyaan yang menstimulasi proses diskusi dan berpikir kritis',
      ],
      upayaMempelajari:
        'Mempelajari strategi diskusi kelompok kecil (Think-Pair-Share) melalui modul pelatihan mandiri di Ruang GTK dan berdiskusi dengan rekan sejawat.',
      tanggalObservasi: '2026-03-18',
      kelasJenjang: 'Kelas V-B',
      mataPelajaranObservasi: 'IPAS (Ilmu Pengetahuan Alam dan Sosial)',
      topikMateri: 'Ekosistem dan Jaring-Jaring Makanan di Lingkungan Sekitar',
      catatanPraObservasi:
        'Mohon pengamatan difokuskan pada pemerataan partisipasi siswa saat kerja kelompok berlangsung.',
      modulAjar: {
        namaFile: 'Modul_Ajar_IPAS_Ekosistem_V-B.pdf',
        ukuranBytes: 1420500,
        tipeMime: 'application/pdf',
        tautanUrl: '',
        diunggahPada: '2026-03-05',
      },
      refleksiTantangan:
        'Sebagian peserta didik masih cenderung pasif dalam kelompok beranggotakan 5 orang sehingga perlu pembagian peran yang lebih spesifik.',
      rencanaTindakLanjut:
        'Menerapkan kartu peran (ketua, pencatat, penyaji, pencari sumber) dan mengurangi ukuran kelompok menjadi 3-4 siswa.',
      dukunganDibutuhkan: 'Pendampingan rekan sejawat untuk menguji coba kartu peran pada pertemuan berikutnya.',
      periodeTindakLanjut: 'April – Mei 2026',
      statusObservasi: 'Sudah Observasi',
    },
    pengembanganKompetensi: [
      {
        id: 'rhk-item-1',
        katalogId: 'rhk-pelatihan-mandiri',
        judulRhk:
          'Meningkatnya kompetensi melalui peran sebagai Peserta pelatihan mandiri sesuai model kompetensi Guru, Kepala Sekolah, dan/atau Pengawas Sekolah',
        buktiDukungJenis: 'Sertifikat Topik Pelatihan Mandiri Ruang GTK',
        poinPerKegiatan: 8,
        targetKuantitas: 2,
        catatanRealisasi: 'Menyelesaikan topik Pembelajaran Terdiferensiasi dan Asesmen Awal Pembelajaran.',
        status: 'selesai',
        lampiran: {
          namaFile: 'Sertifikat_Topik_Diferensiasi_Ratna.pdf',
          ukuranBytes: 645100,
          tipeMime: 'application/pdf',
          tautanUrl: '',
          diunggahPada: '2026-02-20',
        },
      },
      {
        id: 'rhk-item-2',
        katalogId: 'rhk-observasi-sejawat',
        judulRhk:
          'Meningkatnya kompetensi melalui peran sebagai Partisipan observasi praktik pembelajaran (persiapan, pelaksanaan, dan diskusi tindak lanjut) bersama rekan sejawat',
        buktiDukungJenis: 'Laporan Observasi Rekan Sejawat',
        poinPerKegiatan: 8,
        targetKuantitas: 2,
        catatanRealisasi: 'Observasi silang dengan Guru Kelas IV-A dan Guru Kelas VI-B.',
        status: 'proses',
        lampiran: null,
      },
      {
        id: 'rhk-item-3',
        katalogId: 'rhk-peserta-praktik-baik',
        judulRhk:
          'Meningkatnya kompetensi melalui peran sebagai Peserta berbagi praktik baik yang diselenggarakan komunitas belajar',
        buktiDukungJenis: 'Sertifikat Peserta Kegiatan Komunitas Belajar',
        poinPerKegiatan: 4,
        targetKuantitas: 1,
        catatanRealisasi: 'Mengikuti webinar Kombel Menteng Berkarya tentang Numerasi Kontekstual.',
        status: 'selesai',
        lampiran: {
          namaFile: 'Sertifikat_Webinar_Kombel_Menteng.pdf',
          ukuranBytes: 512000,
          tipeMime: 'application/pdf',
          tautanUrl: '',
          diunggahPada: '2026-03-01',
        },
      },
    ],
    tugasTambahan: [
      {
        id: 'tt-1',
        jenisTugas: 'Wali Kelas',
        nomorSk: '800/014/SDN01-MTG/I/2026',
        tanggalSk: '2026-01-05',
        pejabatPenetap: 'Kepala SDN 01 Menteng',
        keterangan: 'Wali Kelas V-B Tahun Ajaran 2025/2026 (28 peserta didik).',
        status: 'selesai',
        lampiran: {
          namaFile: 'SK_Wali_Kelas_VB_2026.pdf',
          ukuranBytes: 482000,
          tipeMime: 'application/pdf',
          tautanUrl: '',
          diunggahPada: '2026-01-12',
        },
      },
      {
        id: 'tt-2',
        jenisTugas: 'Koordinator Proyek Penguatan Profil Pelajar Pancasila (P5)',
        nomorSk: '800/019/SDN01-MTG/I/2026',
        tanggalSk: '2026-01-08',
        pejabatPenetap: 'Kepala SDN 01 Menteng',
        keterangan: 'Koordinator tema Gaya Hidup Berkelanjutan Fase C.',
        status: 'proses',
        lampiran: null,
      },
    ],
    perilakuKerja: createDefaultPerilakuKerja(true),
    dokumenWajib: createDefaultDokumenWajib(true),
    lmsProgress: createDefaultLmsProgress(true),
  };
}

export function createBlankGtkRecord(namaAwal = 'GTK Baru'): GtkRecord {
  return {
    id: `gtk-${Date.now()}`,
    periodeAktif: PERIODE_OPTIONS[0],
    statusPengajuan: 'draf',
    terakhirDisimpan: new Date().toISOString(),
    biodata: {
      fotoUrl: '',
      namaLengkap: namaAwal === 'GTK Baru' ? '' : namaAwal,
      gelarDepan: '',
      gelarBelakang: '',
      nik: '',
      nuptk: '',
      nip: '',
      tempatLahir: '',
      tanggalLahir: '',
      jenisKelamin: 'Perempuan',
      agama: 'Islam',
      alamatDomisili: '',
      emailBelajarId: '',
      emailPribadi: '',
      nomorTelepon: '',
      statusKepegawaian: 'PNS',
      pangkatGolongan: 'III/a - Penata Muda',
      tmtPengangkatan: '',
      jabatanFungsional: 'Guru Ahli Pertama',
      namaSatuanPendidikan: '',
      npsn: '',
      jenjang: 'SD / MI',
      kabupatenKota: '',
      provinsi: '',
      mataPelajaran: '',
      bebanMengajarJp: 24,
      pendidikanTerakhir: 'D4 / S1',
      programStudi: '',
      perguruanTinggi: '',
      tahunLulus: '',
      statusSertifikasi: 'Belum Sertifikasi',
      nrg: '',
      nomorSertifikatPendidik: '',
    },
    praktikKinerja: {
      indikatorId: '',
      fokusPerilakuTerpilih: [],
      upayaMempelajari: '',
      tanggalObservasi: '',
      kelasJenjang: '',
      mataPelajaranObservasi: '',
      topikMateri: '',
      catatanPraObservasi: '',
      modulAjar: null,
      refleksiTantangan: '',
      rencanaTindakLanjut: '',
      dukunganDibutuhkan: '',
      periodeTindakLanjut: '',
      statusObservasi: 'Belum Dijadwalkan',
    },
    pengembanganKompetensi: [],
    tugasTambahan: [],
    perilakuKerja: createDefaultPerilakuKerja(false),
    dokumenWajib: createDefaultDokumenWajib(false),
    lmsProgress: createDefaultLmsProgress(false),
  };
}
