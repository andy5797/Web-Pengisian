import React, { useState } from 'react';
import { Award, CheckCircle2, Printer } from 'lucide-react';
import { DokumenWajibItem, GtkRecord, SubmissionStatus } from '../types/gtk';
import { ALL_LMS_LESSONS, LMS_UNITS, createDefaultLmsProgress } from '../data/lmsCatalog';
import { CompletionSummary, formatFullName, isLessonCompleted } from '../utils/storage';
import { DokumenRekapSection } from './DokumenRekapSection';

interface NilaiRekapLmsSectionProps {
  record: GtkRecord;
  summary: CompletionSummary;
  onOpenLesson: (lessonId: string) => void;
  onUpdateDokumen: (updated: DokumenWajibItem[]) => void;
  onUpdateSubmissionStatus: (status: SubmissionStatus) => void;
  onImportJsonRecord: (imported: GtkRecord) => void;
}

export const NilaiRekapLmsSection: React.FC<NilaiRekapLmsSectionProps> = ({
  record,
  summary,
  onOpenLesson,
  onUpdateDokumen,
  onUpdateSubmissionStatus,
  onImportJsonRecord,
}) => {
  const [activeTab, setActiveTab] = useState<'gradebook' | 'skp'>('gradebook');
  const progress = record.lmsProgress || createDefaultLmsProgress(false);
  const quizLessons = ALL_LMS_LESSONS.filter((l) => l.tipe === 'kuis');
  const assignmentLessons = ALL_LMS_LESSONS.filter(
    (l) => l.tipe === 'tugas-data' || l.tipe === 'aksi-nyata'
  );

  const eligibleForCertificate = summary.lmsPercent >= 60;

  return (
    <div className="space-y-8">
      <div className="no-print flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Buku Nilai LMS, Sertifikat &amp; Rekap SKP
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Pantau nilai kuis, status penyelesaian tugas pengisian data, sertifikat pelatihan, dan cetak rekap SKP.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 self-start">
          <button
            type="button"
            onClick={() => setActiveTab('gradebook')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'gradebook'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Nilai LMS &amp; Sertifikat
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('skp')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'skp'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Dokumen &amp; Rekap SKP
          </button>
        </div>
      </div>

      {activeTab === 'gradebook' ? (
        <div className="space-y-8">
          {/* Ringkasan Nilai LMS */}
          <section className="no-print grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Ketuntasan Modul LMS</p>
              <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {summary.lmsCompletedLessons} / {summary.lmsTotalLessons}
              </p>
              <p className="mt-1 text-xs text-slate-600 tabular-nums">
                Progres keseluruhan {summary.lmsPercent}%
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Rata-Rata Nilai Kuis</p>
              <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {summary.averageQuizScore !== null ? `${summary.averageQuizScore}%` : '—'}
              </p>
              <p className="mt-1 text-xs text-slate-600 tabular-nums">
                {Object.keys(progress.quizScores).length} dari {quizLessons.length} kuis dikerjakan
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-medium text-slate-500">Poin RHK Terkumpul</p>
              <p className="mt-2 font-mono text-2xl font-bold text-blue-700 tabular-nums">
                {summary.totalPoinKompetensi} Poin
              </p>
              <p className="mt-1 text-xs text-slate-600">Target minimal 32 poin per semester</p>
            </div>
          </section>

          {/* Tabel Buku Nilai Kuis */}
          <section className="no-print rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="border-b border-slate-200 px-6 py-4">
              <h3 className="font-display text-base font-semibold text-slate-900">
                01. Daftar Nilai Kuis &amp; Evaluasi Pemahaman
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                    <th className="py-3 px-6">Kode</th>
                    <th className="py-3 px-4">Nama Kuis / Evaluasi</th>
                    <th className="py-3 px-4">Modul</th>
                    <th className="py-3 px-4 text-right">Nilai</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {quizLessons.map((quiz) => {
                    const result = progress.quizScores[quiz.id];
                    const unit = LMS_UNITS.find((u) => u.id === quiz.unitId);
                    return (
                      <tr key={quiz.id} className="hover:bg-slate-50/70">
                        <td className="py-3 px-6 font-mono text-xs text-slate-500 tabular-nums">
                          {quiz.kode}
                        </td>
                        <td className="py-3 px-4 font-medium text-slate-900">{quiz.judul}</td>
                        <td className="py-3 px-4 text-xs text-slate-600">{unit?.nomor}</td>
                        <td className="py-3 px-4 text-right font-mono font-semibold tabular-nums text-slate-900">
                          {result ? `${result.score}%` : '—'}
                        </td>
                        <td className="py-3 px-4 text-xs">
                          {result ? (
                            result.passed ? (
                              <span className="font-medium text-green-700">Lulus (≥70%)</span>
                            ) : (
                              <span className="font-medium text-red-700">Perlu Mengulang</span>
                            )
                          ) : (
                            <span className="text-slate-500">Belum Dikerjakan</span>
                          )}
                        </td>
                        <td className="py-3 px-6 text-right">
                          <button
                            type="button"
                            onClick={() => onOpenLesson(quiz.id)}
                            className="rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap"
                          >
                            {result ? 'Tinjau Kuis' : 'Kerjakan'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Tabel Tugas Pengisian Data & Aksi Nyata */}
          <section className="no-print rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="border-b border-slate-200 px-6 py-4">
              <h3 className="font-display text-base font-semibold text-slate-900">
                02. Status Tugas Pengisian Data &amp; Aksi Nyata
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                    <th className="py-3 px-6">Kode</th>
                    <th className="py-3 px-4">Aktivitas Penugasan</th>
                    <th className="py-3 px-4">Jenis</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-6 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {assignmentLessons.map((lesson) => {
                    const done = isLessonCompleted(record, lesson);
                    return (
                      <tr key={lesson.id} className="hover:bg-slate-50/70">
                        <td className="py-3 px-6 font-mono text-xs text-slate-500 tabular-nums">
                          {lesson.kode}
                        </td>
                        <td className="py-3 px-4 font-medium text-slate-900">{lesson.judul}</td>
                        <td className="py-3 px-4 text-xs text-slate-600">
                          {lesson.tipe === 'aksi-nyata' ? 'Aksi Nyata' : 'Pengisian Data GTK'}
                        </td>
                        <td className="py-3 px-4 text-xs">
                          {done ? (
                            <span className="inline-flex items-center gap-1 font-medium text-green-700">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Selesai
                            </span>
                          ) : (
                            <span className="font-medium text-amber-700">Belum Tuntas</span>
                          )}
                        </td>
                        <td className="py-3 px-6 text-right">
                          <button
                            type="button"
                            onClick={() => onOpenLesson(lesson.id)}
                            className="rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap"
                          >
                            Buka Tugas
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Pratinjau Sertifikat Penyelesaian LMS Ruang GTK (Siap Cetak) */}
          <section className="rounded-xl border border-slate-200 bg-white p-8 space-y-6">
            <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <Award className="h-5 w-5 text-blue-700" />
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    Sertifikat Penyelesaian Program LMS Ruang GTK
                  </h3>
                  <p className="text-xs text-slate-500">
                    {eligibleForCertificate
                      ? 'Ketuntasan modul memenuhi syarat untuk dicetak sebagai bukti dukung pengembangan kompetensi.'
                      : `Selesaikan minimal 60% aktivitas LMS (saat ini ${summary.lmsPercent}%) untuk mengaktifkan cetak sertifikat.`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={!eligibleForCertificate}
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 disabled:bg-slate-300 disabled:cursor-not-allowed whitespace-nowrap"
              >
                <Printer className="h-3.5 w-3.5" />
                Cetak Sertifikat LMS
              </button>
            </div>

            <div className="rounded-xl border-2 border-slate-900 bg-slate-50/40 p-8 text-center space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Sertifikat Pelatihan &amp; Pengelolaan Kinerja Mandiri
              </p>
              <h4 className="font-display text-2xl font-bold text-slate-900">
                {formatFullName(record)}
              </h4>
              <p className="text-sm text-slate-600 font-mono tabular-nums">
                NIP: {record.biodata.nip || '-'} · NUPTK: {record.biodata.nuptk || '-'}
              </p>
              <p className="mx-auto max-w-2xl text-sm text-slate-700 leading-relaxed">
                Telah berpartisipasi aktif dalam program{' '}
                <span className="font-semibold text-slate-900">
                  LMS Pengisian Data &amp; Pengelolaan Kinerja Ruang GTK
                </span>{' '}
                pada satuan pendidikan{' '}
                <span className="font-semibold text-slate-900">
                  {record.biodata.namaSatuanPendidikan || 'Satuan Pendidikan'}
                </span>{' '}
                periode <span className="font-semibold">{record.periodeAktif}</span> dengan
                ketuntasan modul <span className="font-mono font-semibold">{summary.lmsPercent}%</span>{' '}
                dan capaian <span className="font-mono font-semibold">{summary.totalPoinKompetensi} Poin RHK</span>.
              </p>
            </div>
          </section>
        </div>
      ) : (
        <DokumenRekapSection
          record={record}
          summary={summary}
          onUpdateDokumen={onUpdateDokumen}
          onUpdateSubmissionStatus={onUpdateSubmissionStatus}
          onImportJsonRecord={onImportJsonRecord}
        />
      )}
    </div>
  );
};
