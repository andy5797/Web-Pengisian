export type NavSection =
  | 'beranda'
  | 'ruang-belajar'
  | 'katalog-pelatihan'
  | 'nilai-rekap';

export type LmsLessonType = 'materi' | 'kuis' | 'tugas-data' | 'aksi-nyata';

export type DataFormKey =
  | 'biodata'
  | 'praktik-kinerja'
  | 'pengembangan-kompetensi'
  | 'tugas-tambahan'
  | 'perilaku-kerja'
  | 'dokumen-wajib';

export type SubmissionStatus = 'draf' | 'diajukan' | 'disetujui';

export type EvidenceStatus = 'belum' | 'proses' | 'selesai';

export interface FileAttachment {
  namaFile: string;
  ukuranBytes: number;
  tipeMime: string;
  tautanUrl: string;
  diunggahPada: string;
}

export interface QuizQuestion {
  id: string;
  pertanyaan: string;
  opsi: string[];
  jawabanBenarIndex: number;
  pembahasan: string;
}

export interface LmsLesson {
  id: string;
  unitId: string;
  kode: string;
  judul: string;
  tipe: LmsLessonType;
  durasiMenit: number;
  ringkasan: string;
  poinMateri?: string[];
  contohPraktik?: string;
  pertanyaanKuis?: QuizQuestion[];
  formKey?: DataFormKey;
  poinKompetensi?: number;
}

export interface LmsUnit {
  id: string;
  nomor: string;
  judul: string;
  deskripsi: string;
  kategori: 'Orientasi & Profil' | 'Praktik Pembelajaran' | 'Pelatihan Mandiri' | 'Perilaku & Tugas' | 'Evaluasi Akhir';
  estimasiWaktu: string;
  poinRhk?: number;
  pelajaran: LmsLesson[];
}

export interface LmsProgress {
  completedLessonIds: string[];
  quizScores: Record<string, { score: number; passed: boolean; answers: Record<string, number>; attemptedAt: string }>;
  enrolledUnitIds: string[];
  aksiNyataNotes: Record<string, string>;
  aksiNyataFiles: Record<string, FileAttachment | null>;
}

export interface BiodataGtk {
  fotoUrl: string;
  namaLengkap: string;
  gelarDepan: string;
  gelarBelakang: string;
  nik: string;
  nuptk: string;
  nip: string;
  tempatLahir: string;
  tanggalLahir: string;
  jenisKelamin: 'Laki-laki' | 'Perempuan';
  agama: string;
  alamatDomisili: string;
  emailBelajarId: string;
  emailPribadi: string;
  nomorTelepon: string;
  statusKepegawaian: string;
  pangkatGolongan: string;
  tmtPengangkatan: string;
  jabatanFungsional: string;
  namaSatuanPendidikan: string;
  npsn: string;
  jenjang: string;
  kabupatenKota: string;
  provinsi: string;
  mataPelajaran: string;
  bebanMengajarJp: number;
  pendidikanTerakhir: string;
  programStudi: string;
  perguruanTinggi: string;
  tahunLulus: string;
  statusSertifikasi: 'Sudah Sertifikasi' | 'Dalam Proses PPG' | 'Belum Sertifikasi';
  nrg: string;
  nomorSertifikatPendidik: string;
}

export interface PraktikKinerja {
  indikatorId: string;
  fokusPerilakuTerpilih: string[];
  upayaMempelajari: string;
  tanggalObservasi: string;
  kelasJenjang: string;
  mataPelajaranObservasi: string;
  topikMateri: string;
  catatanPraObservasi: string;
  modulAjar?: FileAttachment | null;
  refleksiTantangan: string;
  rencanaTindakLanjut: string;
  dukunganDibutuhkan: string;
  periodeTindakLanjut: string;
  statusObservasi: 'Belum Dijadwalkan' | 'Menunggu Observasi' | 'Sudah Observasi' | 'Tindak Lanjut Selesai';
}

export interface RhkKompetensiItem {
  id: string;
  katalogId: string;
  judulRhk: string;
  buktiDukungJenis: string;
  poinPerKegiatan: number;
  targetKuantitas: number;
  catatanRealisasi: string;
  status: EvidenceStatus;
  lampiran?: FileAttachment | null;
}

export interface TugasTambahanItem {
  id: string;
  jenisTugas: string;
  nomorSk: string;
  tanggalSk: string;
  pejabatPenetap: string;
  keterangan: string;
  status: EvidenceStatus;
  lampiran?: FileAttachment | null;
}

export interface PerilakuKerjaItem {
  aspekId: string;
  namaAspek: string;
  indikatorTerpilih: string;
  perwujudanTerpilih: string;
  catatanPenerapan: string;
}

export interface DokumenWajibItem {
  id: string;
  namaDokumen: string;
  kategori: 'Kurikulum' | 'Pembelajaran' | 'Kehadiran' | 'Kepegawaian';
  wajib: boolean;
  deskripsi: string;
  status: EvidenceStatus;
  lampiran?: FileAttachment | null;
}

export interface GtkRecord {
  id: string;
  periodeAktif: string;
  statusPengajuan: SubmissionStatus;
  terakhirDisimpan: string;
  biodata: BiodataGtk;
  praktikKinerja: PraktikKinerja;
  pengembanganKompetensi: RhkKompetensiItem[];
  tugasTambahan: TugasTambahanItem[];
  perilakuKerja: PerilakuKerjaItem[];
  dokumenWajib: DokumenWajibItem[];
  lmsProgress?: LmsProgress;
}
