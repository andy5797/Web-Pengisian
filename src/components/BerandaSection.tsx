import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FolderPlus,
  PlayCircle,
  RotateCcw,
  Trash2,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { GtkRecord, NavSection } from '../types/gtk';
import { CompletionSummary, formatFullName, isLessonCompleted } from '../utils/storage';
import { PERIODE_OPTIONS } from '../data/gtkCatalog';
import { ALL_LMS_LESSONS, LMS_UNITS } from '../data/lmsCatalog';

interface BerandaSectionProps {
  record: GtkRecord;
  allRecords: GtkRecord[];
  summary: CompletionSummary;
  onNavigate: (section: NavSection, lessonId?: string) => void;
  onSelectRecord: (id: string) => void;
  onCreateBlankRecord: (nama?: string) => void;
  onResetSampleRecord: () => void;
  onDeleteRecord: (id: string) => void;
  onChangePeriode: (periode: string) => void;
}

export const BerandaSection: React.FC<BerandaSectionProps> = ({
  record,
  allRecords,
  summary,
  onNavigate,
  onSelectRecord,
  onCreateBlankRecord,
  onResetSampleRecord,
  onDeleteRecord,
  onChangePeriode,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [newName, setNewName] = useState('');
  const [showNewForm, setShowNewForm] = useState(false);

  // Cari aktivitas LMS berikutnya yang belum selesai
  const nextIncompleteLesson =
    ALL_LMS_LESSONS.find((lesson) => !isLessonCompleted(record, lesson)) || ALL_LMS_LESSONS[0];

  const handleAddProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateBlankRecord(newName.trim() || 'GTK Baru');
    setNewName('');
    setShowNewForm(false);
    onNavigate('ruang-belajar', 'u1-tugas-1');
  };

  return (
    <div className="space-y-8">
      {/* Header Profil & Lanjutkan Belajar LMS */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-5">
            {record.biodata.fotoUrl && !imgFailed ? (
              <img
                src={record.biodata.fotoUrl}
                alt={formatFullName(record)}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-20 w-20 shrink-0 rounded-xl border border-slate-200 object-cover"
              />
            ) : (
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-xl font-bold text-slate-600">
                {(record.biodata.namaLengkap || 'GT')
                  .split(' ')
                  .slice(0, 2)
                  .map((w) => w[0]?.toUpperCase() || '')
                  .join('')}
              </div>
            )}

            <div className="min-w-0 space-y-1.5">
              <p className="text-xs font-medium text-slate-500">
                Peserta LMS &amp; Pengelolaan Kinerja Ruang GTK
                <span aria-hidden="true"> · </span>
                {record.biodata.statusKepegawaian || 'Status Belum Diisi'}
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 text-balance">
                {formatFullName(record)}
              </h2>
              <p className="text-sm text-slate-600">
                {record.biodata.jabatanFungsional || 'Jabatan belum diisi'}
                <span aria-hidden="true"> · </span>
                {record.biodata.namaSatuanPendidikan || 'Satuan Pendidikan belum diisi'}
                {record.biodata.npsn ? (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      NPSN {record.biodata.npsn}
                    </span>
                  </>
                ) : null}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-slate-500 font-mono tabular-nums">
                <span>NIP: {record.biodata.nip || '-'}</span>
                <span>NUPTK: {record.biodata.nuptk || '-'}</span>
                <span className="font-sans">{record.biodata.emailBelajarId || 'Email belajar.id belum diisi'}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:items-end shrink-0">
            <div className="flex flex-col gap-1">
              <label htmlFor="periode-select" className="text-xs font-medium text-slate-500">
                Periode Program LMS &amp; SKP
              </label>
              <select
                id="periode-select"
                value={record.periodeAktif}
                onChange={(e) => onChangePeriode(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 focus:border-blue-700 focus:outline-none"
              >
                {PERIODE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate('ruang-belajar', nextIncompleteLesson.id)}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
              >
                <PlayCircle className="h-4 w-4" />
                Lanjutkan Belajar &amp; Pengisian
              </button>
              <button
                type="button"
                onClick={() => onNavigate('nilai-rekap')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                Nilai &amp; Rekap SKP
              </button>
            </div>
          </div>
        </div>

        {/* Progress Bar LMS */}
        <div className="mt-6 border-t border-slate-100 pt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-700">Progres Aktivitas LMS (Materi, Kuis &amp; Tugas)</span>
              <span className="font-mono font-semibold text-blue-700 tabular-nums">
                {summary.lmsCompletedLessons}/{summary.lmsTotalLessons} ({summary.lmsPercent}%)
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-700 transition-all duration-300"
                style={{ width: `${summary.lmsPercent}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-700">Kelengkapan Data Pokok &amp; Berkas SKP</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {summary.overallPercent}%
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-slate-800 transition-all duration-300"
                style={{ width: `${summary.overallPercent}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column LMS Metric Strip */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Progres Modul LMS</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {summary.lmsPercent}%
          </p>
          <p className="mt-1 text-xs text-slate-600 tabular-nums">
            {summary.lmsCompletedLessons} dari {summary.lmsTotalLessons} aktivitas tuntas
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Rata-Rata Nilai Kuis</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {summary.averageQuizScore !== null ? `${summary.averageQuizScore}%` : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            {summary.averageQuizScore !== null
              ? 'Ambang kelulusan minimal 70%'
              : 'Belum ada kuis yang dikerjakan'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Poin RHK Kompetensi</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {summary.totalPoinKompetensi} <span className="text-sm font-normal text-slate-500">/ 32 Poin</span>
          </p>
          <p
            className={`mt-1 text-xs font-medium ${
              summary.totalPoinKompetensi >= 32 ? 'text-green-700' : 'text-amber-700'
            }`}
          >
            {summary.totalPoinKompetensi >= 32
              ? 'Target minimal terpenuhi'
              : `Kurang ${32 - summary.totalPoinKompetensi} poin lagi`}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Biodata &amp; Berkas Wajib</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {summary.biodataPercent}%
          </p>
          <p className="mt-1 text-xs text-slate-600 tabular-nums">
            {summary.dokumenSelesai}/{summary.dokumenTotal} berkas bukti dukung siap
          </p>
        </div>
      </section>

      {/* Daftar Modul Kelas LMS */}
      <section className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900">
              Kurikulum Modul &amp; Tugas Pengisian Ruang GTK
            </h3>
            <p className="text-sm text-slate-600">
              Pelajari materi panduan, selesaikan kuis pemahaman, lalu tuntaskan tugas pengisian data di setiap modul.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('katalog-pelatihan')}
            className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0 self-start sm:self-center"
          >
            Lihat Semua Modul &amp; Silabus
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {LMS_UNITS.map((unit) => {
            const doneCount = unit.pelajaran.filter((l) => isLessonCompleted(record, l)).length;
            const totalCount = unit.pelajaran.length;
            const unitPct = Math.round((doneCount / totalCount) * 100);
            const firstPending =
              unit.pelajaran.find((l) => !isLessonCompleted(record, l)) || unit.pelajaran[0];

            return (
              <article
                key={unit.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>
                      {unit.nomor}
                      <span aria-hidden="true"> · </span>
                      {unit.kategori}
                    </span>
                    <span className="font-mono tabular-nums">{unit.estimasiWaktu}</span>
                  </div>
                  <h4 className="font-display text-base font-semibold text-slate-900 leading-snug">
                    {unit.judul}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{unit.deskripsi}</p>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs tabular-nums">
                      <span className="text-slate-500">
                        {doneCount}/{totalCount} aktivitas selesai
                      </span>
                      <span
                        className={`font-mono font-semibold ${
                          unitPct === 100 ? 'text-green-700' : 'text-slate-700'
                        }`}
                      >
                        {unitPct}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          unitPct === 100 ? 'bg-green-600' : 'bg-blue-700'
                        }`}
                        style={{ width: `${unitPct}%` }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('ruang-belajar', firstPending.id)}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors"
                  >
                    {unitPct === 100 ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                        Tinjau Kembali Modul
                      </>
                    ) : (
                      <>
                        Buka Modul &amp; Kerjakan
                        <ArrowRight className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Manajemen Multi-Profil GTK */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900">
              Akun Peserta / Profil GTK Tersimpan ({allRecords.length})
            </h3>
            <p className="text-sm text-slate-600">
              Kelola progres LMS dan data pengisian Ruang GTK untuk satu atau beberapa guru sekaligus.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowNewForm((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Tambah Peserta / Formulir Kosong
            </button>
            <button
              type="button"
              onClick={onResetSampleRecord}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Muat Contoh Data GTK
            </button>
          </div>
        </div>

        {showNewForm && (
          <form
            onSubmit={handleAddProfile}
            className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4"
          >
            <FolderPlus className="h-4 w-4 text-blue-700 shrink-0" />
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Nama lengkap guru / GTK baru (opsional)..."
              className="min-w-[240px] flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              Buat &amp; Mulai Modul 1
            </button>
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              Batal
            </button>
          </form>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <th className="py-2.5 pr-4">Nama Peserta GTK</th>
                <th className="py-2.5 px-4">NIP / NUPTK</th>
                <th className="py-2.5 px-4">Satuan Pendidikan</th>
                <th className="py-2.5 px-4">Periode</th>
                <th className="py-2.5 pl-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {allRecords.map((item) => {
                const isActive = item.id === record.id;
                return (
                  <tr key={item.id} className={isActive ? 'bg-blue-50/40' : 'hover:bg-slate-50'}>
                    <td className="py-3 pr-4 font-medium text-slate-900">
                      <div className="flex items-center gap-2">
                        {isActive ? (
                          <UserCheck className="h-4 w-4 shrink-0 text-blue-700" />
                        ) : (
                          <ClipboardCheck className="h-4 w-4 shrink-0 text-slate-400" />
                        )}
                        <span>{formatFullName(item)}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums">
                      {item.biodata.nip || item.biodata.nuptk || 'Belum diisi'}
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {item.biodata.namaSatuanPendidikan || 'Belum diisi'}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600">{item.periodeAktif}</td>
                    <td className="py-3 pl-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        {!isActive ? (
                          <button
                            type="button"
                            onClick={() => onSelectRecord(item.id)}
                            className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap"
                          >
                            Aktifkan
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-700">
                            <FileCheck2 className="h-3.5 w-3.5" />
                            Aktif
                          </span>
                        )}
                        {allRecords.length > 1 && (
                          <button
                            type="button"
                            onClick={() => onDeleteRecord(item.id)}
                            aria-label={`Hapus profil ${formatFullName(item)}`}
                            className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
