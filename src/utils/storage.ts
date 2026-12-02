import { GtkRecord, LmsLesson } from '../types/gtk';
import { createSampleGtkRecord } from '../data/gtkCatalog';
import { ALL_LMS_LESSONS, createDefaultLmsProgress } from '../data/lmsCatalog';

const STORAGE_KEY = 'ruang_gtk_records_v1';
const ACTIVE_ID_KEY = 'ruang_gtk_active_id_v1';

export interface CompletionSummary {
  biodataFilled: number;
  biodataTotal: number;
  biodataPercent: number;
  praktikComplete: boolean;
  praktikPercent: number;
  totalPoinKompetensi: number;
  targetPoinMinimal: number;
  kompetensiPercent: number;
  tugasTambahanCount: number;
  perilakuFilled: number;
  perilakuTotal: number;
  dokumenSelesai: number;
  dokumenTotal: number;
  overallPercent: number;
  lmsCompletedLessons: number;
  lmsTotalLessons: number;
  lmsPercent: number;
  averageQuizScore: number | null;
}

export function ensureLmsProgress(record: GtkRecord): GtkRecord {
  if (record.lmsProgress) return record;
  return {
    ...record,
    lmsProgress: createDefaultLmsProgress(false),
  };
}

export function loadGtkRecords(): { records: GtkRecord[]; activeId: string } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const savedActive = localStorage.getItem(ACTIVE_ID_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as GtkRecord[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        const hydrated = parsed.map(ensureLmsProgress);
        const validActive = hydrated.some((r) => r.id === savedActive)
          ? (savedActive as string)
          : hydrated[0].id;
        return { records: hydrated, activeId: validActive };
      }
    }
  } catch {
    // Fallback to initial sample record
  }
  const initial = createSampleGtkRecord();
  return { records: [initial], activeId: initial.id };
}

export function saveGtkRecords(records: GtkRecord[], activeId: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    localStorage.setItem(ACTIVE_ID_KEY, activeId);
  } catch {
    // Ignore storage quota issues safely
  }
}

export function isLessonCompleted(record: GtkRecord, lesson: LmsLesson): boolean {
  const progress = record.lmsProgress;
  if (progress?.completedLessonIds.includes(lesson.id)) return true;

  if (lesson.tipe === 'kuis') {
    return Boolean(progress?.quizScores[lesson.id]?.passed);
  }

  if (lesson.tipe === 'aksi-nyata') {
    return Boolean(progress?.aksiNyataFiles[lesson.id]);
  }

  if (lesson.tipe === 'tugas-data' && lesson.formKey) {
    if (lesson.formKey === 'biodata') {
      const b = record.biodata;
      return Boolean(b.namaLengkap && b.nik && b.namaSatuanPendidikan && b.emailBelajarId);
    }
    if (lesson.formKey === 'praktik-kinerja') {
      return Boolean(record.praktikKinerja.indikatorId && record.praktikKinerja.tanggalObservasi);
    }
    if (lesson.formKey === 'pengembangan-kompetensi') {
      const pts = record.pengembanganKompetensi.reduce(
        (acc, i) => acc + i.poinPerKegiatan * i.targetKuantitas,
        0
      );
      return pts >= 32;
    }
    if (lesson.formKey === 'perilaku-kerja') {
      return (
        record.perilakuKerja.filter((p) => p.indikatorTerpilih && p.perwujudanTerpilih).length === 7
      );
    }
    if (lesson.formKey === 'dokumen-wajib') {
      return record.dokumenWajib.every((d) => d.status === 'selesai' || d.lampiran);
    }
  }

  return false;
}

export function computeCompletionSummary(record: GtkRecord): CompletionSummary {
  const b = record.biodata;
  const requiredBioFields = [
    b.namaLengkap,
    b.nik,
    b.tempatLahir,
    b.tanggalLahir,
    b.emailBelajarId,
    b.nomorTelepon,
    b.statusKepegawaian,
    b.jabatanFungsional,
    b.namaSatuanPendidikan,
    b.npsn,
    b.kabupatenKota,
    b.provinsi,
    b.mataPelajaran,
    b.pendidikanTerakhir,
    b.programStudi,
    b.perguruanTinggi,
  ];
  const biodataFilled = requiredBioFields.filter((v) => String(v || '').trim().length > 0).length;
  const biodataTotal = requiredBioFields.length;
  const biodataPercent = Math.round((biodataFilled / biodataTotal) * 100);

  const pk = record.praktikKinerja;
  const pkChecks = [
    Boolean(pk.indikatorId),
    pk.fokusPerilakuTerpilih.length > 0,
    Boolean(pk.upayaMempelajari.trim()),
    Boolean(pk.tanggalObservasi),
    Boolean(pk.kelasJenjang.trim() && pk.mataPelajaranObservasi.trim()),
  ];
  const pkFilled = pkChecks.filter(Boolean).length;
  const praktikPercent = Math.round((pkFilled / pkChecks.length) * 100);
  const praktikComplete = pkFilled === pkChecks.length;

  const totalPoinKompetensi = record.pengembanganKompetensi.reduce(
    (sum, item) => sum + item.poinPerKegiatan * item.targetKuantitas,
    0
  );
  const targetPoinMinimal = 32;
  const kompetensiPercent = Math.min(100, Math.round((totalPoinKompetensi / targetPoinMinimal) * 100));

  const perilakuTotal = record.perilakuKerja.length || 7;
  const perilakuFilled = record.perilakuKerja.filter(
    (p) => p.indikatorTerpilih.trim().length > 0 && p.perwujudanTerpilih.trim().length > 0
  ).length;
  const perilakuPercent = Math.round((perilakuFilled / perilakuTotal) * 100);

  const dokumenTotal = record.dokumenWajib.length || 4;
  const dokumenSelesai = record.dokumenWajib.filter((d) => d.status === 'selesai' || d.lampiran).length;
  const dokumenPercent = Math.round((dokumenSelesai / dokumenTotal) * 100);

  const overallPercent = Math.round(
    (biodataPercent + praktikPercent + kompetensiPercent + perilakuPercent + dokumenPercent) / 5
  );

  const lmsTotalLessons = ALL_LMS_LESSONS.length;
  const lmsCompletedLessons = ALL_LMS_LESSONS.filter((lesson) =>
    isLessonCompleted(record, lesson)
  ).length;
  const lmsPercent = Math.round((lmsCompletedLessons / lmsTotalLessons) * 100);

  const quizValues = Object.values(record.lmsProgress?.quizScores || {});
  const averageQuizScore =
    quizValues.length > 0
      ? Math.round(quizValues.reduce((acc, q) => acc + q.score, 0) / quizValues.length)
      : null;

  return {
    biodataFilled,
    biodataTotal,
    biodataPercent,
    praktikComplete,
    praktikPercent,
    totalPoinKompetensi,
    targetPoinMinimal,
    kompetensiPercent,
    tugasTambahanCount: record.tugasTambahan.length,
    perilakuFilled,
    perilakuTotal,
    dokumenSelesai,
    dokumenTotal,
    overallPercent,
    lmsCompletedLessons,
    lmsTotalLessons,
    lmsPercent,
    averageQuizScore,
  };
}

export function formatFileSize(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatFullName(record: GtkRecord): string {
  const { gelarDepan, namaLengkap, gelarBelakang } = record.biodata;
  const base = namaLengkap.trim() || 'Nama GTK Belum Diisi';
  return [gelarDepan.trim(), base, gelarBelakang.trim()]
    .filter(Boolean)
    .join(', ')
    .replace(', ' + base, ' ' + base);
}
