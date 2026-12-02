import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  ClipboardCheck,
  FileText,
  HelpCircle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  DokumenWajibItem,
  FileAttachment,
  GtkRecord,
  LmsLesson,
  LmsProgress,
  SubmissionStatus,
} from '../types/gtk';
import { ALL_LMS_LESSONS, LMS_UNITS, createDefaultLmsProgress } from '../data/lmsCatalog';
import { KATALOG_RHK_KOMPETENSI } from '../data/gtkCatalog';
import { CompletionSummary, isLessonCompleted } from '../utils/storage';
import { BiodataSection } from './BiodataSection';
import { PraktikKinerjaSection } from './PraktikKinerjaSection';
import { PengembanganKompetensiSection } from './PengembanganKompetensiSection';
import { TugasPerilakuSection } from './TugasPerilakuSection';
import { DokumenRekapSection } from './DokumenRekapSection';
import { FileUploadControl } from './FileUploadControl';

interface RuangBelajarLmsSectionProps {
  record: GtkRecord;
  summary: CompletionSummary;
  activeLessonId: string;
  onSelectLesson: (lessonId: string) => void;
  onUpdateRecord: (updater: (prev: GtkRecord) => GtkRecord) => void;
  onImportJsonRecord: (imported: GtkRecord) => void;
}

export const RuangBelajarLmsSection: React.FC<RuangBelajarLmsSectionProps> = ({
  record,
  summary,
  activeLessonId,
  onSelectLesson,
  onUpdateRecord,
  onImportJsonRecord,
}) => {
  const lmsProgress: LmsProgress = record.lmsProgress || createDefaultLmsProgress(false);

  const activeLesson = useMemo(
    () => ALL_LMS_LESSONS.find((l) => l.id === activeLessonId) || ALL_LMS_LESSONS[0],
    [activeLessonId]
  );

  const activeUnit = useMemo(
    () => LMS_UNITS.find((u) => u.id === activeLesson.unitId) || LMS_UNITS[0],
    [activeLesson]
  );

  const [expandedUnitIds, setExpandedUnitIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    LMS_UNITS.forEach((u) => {
      initial[u.id] = true;
    });
    return initial;
  });

  // Quiz state for current lesson
  const existingQuiz = lmsProgress.quizScores[activeLesson.id];
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(
    existingQuiz?.answers || {}
  );
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(Boolean(existingQuiz));

  React.useEffect(() => {
    const saved = lmsProgress.quizScores[activeLesson.id];
    setSelectedAnswers(saved?.answers || {});
    setQuizSubmitted(Boolean(saved));
  }, [activeLesson.id, lmsProgress.quizScores]);

  const currentIndex = ALL_LMS_LESSONS.findIndex((l) => l.id === activeLesson.id);
  const prevLesson = currentIndex > 0 ? ALL_LMS_LESSONS[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < ALL_LMS_LESSONS.length - 1 ? ALL_LMS_LESSONS[currentIndex + 1] : null;

  const toggleUnit = (unitId: string) => {
    setExpandedUnitIds((prev) => ({ ...prev, [unitId]: !prev[unitId] }));
  };

  const markLessonCompleted = (lessonId: string, goNext = false) => {
    onUpdateRecord((prev) => {
      const curr = prev.lmsProgress || createDefaultLmsProgress(false);
      const nextCompleted = curr.completedLessonIds.includes(lessonId)
        ? curr.completedLessonIds
        : [...curr.completedLessonIds, lessonId];
      return {
        ...prev,
        lmsProgress: {
          ...curr,
          completedLessonIds: nextCompleted,
        },
      };
    });
    if (goNext && nextLesson) {
      onSelectLesson(nextLesson.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmitQuiz = (lesson: LmsLesson) => {
    const questions = lesson.pertanyaanKuis || [];
    if (questions.length === 0) return;
    let correctCount = 0;
    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.jawabanBenarIndex) {
        correctCount += 1;
      }
    });
    const score = Math.round((correctCount / questions.length) * 100);
    const passed = score >= 70;

    onUpdateRecord((prev) => {
      const curr = prev.lmsProgress || createDefaultLmsProgress(false);
      const nextCompleted =
        passed && !curr.completedLessonIds.includes(lesson.id)
          ? [...curr.completedLessonIds, lesson.id]
          : curr.completedLessonIds;
      return {
        ...prev,
        lmsProgress: {
          ...curr,
          completedLessonIds: nextCompleted,
          quizScores: {
            ...curr.quizScores,
            [lesson.id]: {
              score,
              passed,
              answers: selectedAnswers,
              attemptedAt: new Date().toISOString(),
            },
          },
        },
      };
    });
    setQuizSubmitted(true);
  };

  const handleRetryQuiz = () => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
  };

  const handleSaveAksiNyata = (
    lesson: LmsLesson,
    note: string,
    file: FileAttachment | null,
    claimPoints: boolean
  ) => {
    onUpdateRecord((prev) => {
      const curr = prev.lmsProgress || createDefaultLmsProgress(false);
      const isComplete = Boolean(file || note.trim().length >= 20);
      const nextCompleted =
        isComplete && !curr.completedLessonIds.includes(lesson.id)
          ? [...curr.completedLessonIds, lesson.id]
          : curr.completedLessonIds;

      let nextKompetensi = prev.pengembanganKompetensi;
      if (claimPoints && file) {
        const alreadyClaimed = prev.pengembanganKompetensi.some(
          (item) => item.id === `aksi-${lesson.id}`
        );
        if (!alreadyClaimed) {
          const cat = KATALOG_RHK_KOMPETENSI[0];
          nextKompetensi = [
            ...prev.pengembanganKompetensi,
            {
              id: `aksi-${lesson.id}`,
              katalogId: cat.id,
              judulRhk: `${cat.judul} (Klaim Aksi Nyata LMS)`,
              buktiDukungJenis: cat.buktiDukung,
              poinPerKegiatan: lesson.poinKompetensi || 8,
              targetKuantitas: 1,
              catatanRealisasi: note || 'Diselesaikan melalui modul Pelatihan Mandiri LMS Ruang GTK.',
              status: 'selesai',
              lampiran: file,
            },
          ];
        }
      }

      return {
        ...prev,
        pengembanganKompetensi: nextKompetensi,
        lmsProgress: {
          ...curr,
          completedLessonIds: nextCompleted,
          aksiNyataNotes: { ...curr.aksiNyataNotes, [lesson.id]: note },
          aksiNyataFiles: { ...curr.aksiNyataFiles, [lesson.id]: file },
        },
      };
    });
  };

  const lessonCompleted = isLessonCompleted(record, activeLesson);

  const renderLessonTypeLabel = (tipe: LmsLesson['tipe']) => {
    if (tipe === 'materi') return 'Materi Pembelajaran';
    if (tipe === 'kuis') return 'Kuis Pemahaman';
    if (tipe === 'aksi-nyata') return 'Aksi Nyata';
    return 'Tugas Pengisian Data';
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12 items-start">
      {/* Silabus LMS (Kiri) */}
      <aside className="xl:col-span-4 rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4 space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-slate-900">
              Silabus Modul LMS
            </h2>
            <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
              {summary.lmsCompletedLessons}/{summary.lmsTotalLessons} Selesai
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-700 transition-all duration-300"
              style={{ width: `${summary.lmsPercent}%` }}
            />
          </div>
        </div>

        <div className="divide-y divide-slate-100 max-h-[75vh] overflow-y-auto">
          {LMS_UNITS.map((unit) => {
            const expanded = expandedUnitIds[unit.id] ?? true;
            const unitDoneCount = unit.pelajaran.filter((p) =>
              isLessonCompleted(record, p)
            ).length;

            return (
              <div key={unit.id} className="bg-white">
                <button
                  type="button"
                  onClick={() => toggleUnit(unit.id)}
                  className="flex w-full items-start justify-between gap-3 px-5 py-3.5 text-left hover:bg-slate-50 transition-colors"
                >
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-xs font-medium text-slate-500 tabular-nums">
                      {unit.nomor}
                      <span aria-hidden="true"> · </span>
                      {unitDoneCount}/{unit.pelajaran.length} aktivitas
                    </p>
                    <p className="font-display text-sm font-semibold text-slate-900 leading-snug">
                      {unit.judul}
                    </p>
                  </div>
                  {expanded ? (
                    <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 mt-1" />
                  ) : (
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 mt-1" />
                  )}
                </button>

                {expanded && (
                  <div className="border-t border-slate-100 bg-slate-50/50 py-1">
                    {unit.pelajaran.map((lesson) => {
                      const isActive = lesson.id === activeLesson.id;
                      const done = isLessonCompleted(record, lesson);
                      const LessonIcon =
                        lesson.tipe === 'materi'
                          ? BookOpen
                          : lesson.tipe === 'kuis'
                          ? HelpCircle
                          : lesson.tipe === 'aksi-nyata'
                          ? Sparkles
                          : ClipboardCheck;

                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => {
                            onSelectLesson(lesson.id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`flex w-full items-start gap-3 px-5 py-2.5 text-left transition-colors ${
                            isActive
                              ? 'bg-blue-50 text-blue-900'
                              : 'text-slate-700 hover:bg-slate-100/80'
                          }`}
                        >
                          <div className="mt-0.5 shrink-0">
                            {done ? (
                              <CheckCircle2 className="h-4 w-4 text-green-600" />
                            ) : (
                              <Circle
                                className={`h-4 w-4 ${
                                  isActive ? 'text-blue-700' : 'text-slate-300'
                                }`}
                              />
                            )}
                          </div>
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <p className="text-xs font-medium leading-snug">
                              <span className="font-mono text-slate-400 mr-1.5">{lesson.kode}</span>
                              <span className={isActive ? 'font-semibold text-blue-900' : ''}>
                                {lesson.judul}
                              </span>
                            </p>
                            <p className="flex items-center gap-1.5 text-[11px] text-slate-500 tabular-nums">
                              <LessonIcon className="h-3 w-3 shrink-0" />
                              <span>{renderLessonTypeLabel(lesson.tipe)}</span>
                              <span aria-hidden="true">·</span>
                              <span>{lesson.durasiMenit} mnt</span>
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>

      {/* Main LMS Activity Stage (Kanan) */}
      <div className="xl:col-span-8 space-y-6 min-w-0">
        {/* Header Unit & Aktivitas Aktif */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-medium text-slate-500">
              {activeUnit.nomor}: {activeUnit.kategori}
              <span aria-hidden="true"> · </span>
              Aktivitas {activeLesson.kode}
              <span aria-hidden="true"> · </span>
              {renderLessonTypeLabel(activeLesson.tipe)}
            </p>
            <span
              className={`text-xs font-semibold ${
                lessonCompleted ? 'text-green-700' : 'text-amber-700'
              }`}
            >
              {lessonCompleted ? 'Aktivitas Selesai' : 'Sedang Dipelajari'}
            </span>
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            {activeLesson.judul}
          </h1>
          <p className="text-sm text-slate-600">{activeLesson.ringkasan}</p>
        </section>

        {/* Konten Berdasarkan Tipe Aktivitas LMS */}
        {activeLesson.tipe === 'materi' && (
          <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
            <div className="space-y-3">
              <h3 className="font-display text-base font-semibold text-slate-900">
                Poin Kunci Materi
              </h3>
              <ul className="space-y-3">
                {(activeLesson.poinMateri || []).map((poin, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50 p-4 text-sm text-slate-800 leading-relaxed"
                  >
                    <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums pt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{poin}</span>
                  </li>
                ))}
              </ul>
            </div>

            {activeLesson.contohPraktik && (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 space-y-1.5">
                <p className="text-xs font-semibold text-slate-700">
                  Studi Kasus &amp; Praktik Baik di Satuan Pendidikan
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {activeLesson.contohPraktik}
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <p className="text-xs text-slate-500">
                Baca materi di atas hingga tuntas, lalu tandai selesai untuk mencatat progres LMS Anda.
              </p>
              <button
                type="button"
                onClick={() => markLessonCompleted(activeLesson.id, true)}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 transition-colors whitespace-nowrap"
              >
                <CheckCircle2 className="h-4 w-4" />
                {lessonCompleted ? 'Lanjut ke Aktivitas Berikutnya' : 'Tandai Selesai & Lanjut'}
              </button>
            </div>
          </section>
        )}

        {activeLesson.tipe === 'kuis' && (
          <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Kuis Pemahaman (Nilai Lulus ≥ 70%)
                </h3>
                <p className="text-xs text-slate-500 tabular-nums">
                  {(activeLesson.pertanyaanKuis || []).length} pertanyaan pilihan ganda
                </p>
              </div>
              {quizSubmitted && lmsProgress.quizScores[activeLesson.id] && (
                <div className="text-right">
                  <p className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                    Nilai: {lmsProgress.quizScores[activeLesson.id].score}%
                  </p>
                  <p
                    className={`text-xs font-semibold ${
                      lmsProgress.quizScores[activeLesson.id].passed
                        ? 'text-green-700'
                        : 'text-red-700'
                    }`}
                  >
                    {lmsProgress.quizScores[activeLesson.id].passed
                      ? 'Lulus Kuis'
                      : 'Belum Lulus — Silakan Ulangi'}
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-6">
              {(activeLesson.pertanyaanKuis || []).map((q, qIdx) => {
                const chosen = selectedAnswers[q.id];
                return (
                  <div key={q.id} className="space-y-3">
                    <p className="text-sm font-semibold text-slate-900">
                      <span className="font-mono text-slate-400 mr-2 tabular-nums">
                        {qIdx + 1}.
                      </span>
                      {q.pertanyaan}
                    </p>
                    <div className="space-y-2">
                      {q.opsi.map((opt, optIdx) => {
                        const isSelected = chosen === optIdx;
                        const isCorrect = q.jawabanBenarIndex === optIdx;
                        let optionStyle =
                          'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
                        if (quizSubmitted) {
                          if (isCorrect) {
                            optionStyle = 'border-green-600 bg-green-50 text-green-900 font-medium';
                          } else if (isSelected && !isCorrect) {
                            optionStyle = 'border-red-500 bg-red-50 text-red-900';
                          }
                        } else if (isSelected) {
                          optionStyle = 'border-blue-700 bg-blue-50/60 text-blue-900 font-medium';
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() =>
                              setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                            }
                            className={`flex w-full items-center gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors ${optionStyle}`}
                          >
                            <span className="font-mono text-xs uppercase text-slate-500">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <p className="rounded-lg bg-slate-50 px-3.5 py-2 text-xs text-slate-600">
                        <span className="font-semibold text-slate-800">Pembahasan:</span>{' '}
                        {q.pembahasan}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              {!quizSubmitted ? (
                <button
                  type="button"
                  onClick={() => handleSubmitQuiz(activeLesson)}
                  disabled={
                    Object.keys(selectedAnswers).length <
                    (activeLesson.pertanyaanKuis || []).length
                  }
                  className="rounded-lg bg-blue-700 px-5 py-2 text-sm font-medium text-white hover:bg-blue-800 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
                >
                  Periksa Jawaban Kuis
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleRetryQuiz}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Ulangi Kuis
                  </button>
                  {nextLesson && (
                    <button
                      type="button"
                      onClick={() => onSelectLesson(nextLesson.id)}
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
                    >
                      Lanjut ke Aktivitas Berikutnya
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {activeLesson.tipe === 'aksi-nyata' && (
          <AksiNyataPanel
            lesson={activeLesson}
            note={lmsProgress.aksiNyataNotes[activeLesson.id] || ''}
            file={lmsProgress.aksiNyataFiles[activeLesson.id] || null}
            onSave={(note, file, claim) => handleSaveAksiNyata(activeLesson, note, file, claim)}
          />
        )}

        {activeLesson.tipe === 'tugas-data' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <FileText className="h-5 w-5 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Tugas Pengisian Data Ruang GTK
                  </p>
                  <p className="text-xs text-slate-600">
                    Lengkapi formulir di bawah ini dan simpan perubahan untuk menyelesaikan aktivitas LMS ini.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => markLessonCompleted(activeLesson.id, true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                Tandai Selesai &amp; Lanjut
              </button>
            </div>

            {activeLesson.formKey === 'biodata' && (
              <BiodataSection
                biodata={record.biodata}
                onSave={(biodata) => {
                  onUpdateRecord((prev) => ({ ...prev, biodata }));
                  markLessonCompleted(activeLesson.id, false);
                }}
              />
            )}

            {activeLesson.formKey === 'praktik-kinerja' && (
              <PraktikKinerjaSection
                praktik={record.praktikKinerja}
                onSave={(praktikKinerja) => {
                  onUpdateRecord((prev) => ({ ...prev, praktikKinerja }));
                  markLessonCompleted(activeLesson.id, false);
                }}
              />
            )}

            {activeLesson.formKey === 'pengembangan-kompetensi' && (
              <PengembanganKompetensiSection
                items={record.pengembanganKompetensi}
                onChange={(pengembanganKompetensi) =>
                  onUpdateRecord((prev) => ({ ...prev, pengembanganKompetensi }))
                }
              />
            )}

            {activeLesson.formKey === 'tugas-tambahan' && (
              <TugasPerilakuSection
                initialTab="tugas"
                tugasTambahan={record.tugasTambahan}
                perilakuKerja={record.perilakuKerja}
                onChangeTugas={(tugasTambahan) =>
                  onUpdateRecord((prev) => ({ ...prev, tugasTambahan }))
                }
                onSavePerilaku={(perilakuKerja) =>
                  onUpdateRecord((prev) => ({ ...prev, perilakuKerja }))
                }
              />
            )}

            {activeLesson.formKey === 'perilaku-kerja' && (
              <TugasPerilakuSection
                initialTab="perilaku"
                tugasTambahan={record.tugasTambahan}
                perilakuKerja={record.perilakuKerja}
                onChangeTugas={(tugasTambahan) =>
                  onUpdateRecord((prev) => ({ ...prev, tugasTambahan }))
                }
                onSavePerilaku={(perilakuKerja) => {
                  onUpdateRecord((prev) => ({ ...prev, perilakuKerja }));
                  markLessonCompleted(activeLesson.id, false);
                }}
              />
            )}

            {activeLesson.formKey === 'dokumen-wajib' && (
              <DokumenRekapSection
                record={record}
                summary={summary}
                onUpdateDokumen={(dokumenWajib: DokumenWajibItem[]) =>
                  onUpdateRecord((prev) => ({ ...prev, dokumenWajib }))
                }
                onUpdateSubmissionStatus={(statusPengajuan: SubmissionStatus) =>
                  onUpdateRecord((prev) => ({ ...prev, statusPengajuan }))
                }
                onImportJsonRecord={onImportJsonRecord}
              />
            )}
          </div>
        )}

        {/* Navigasi Bawah Antar Aktivitas LMS */}
        <div className="no-print flex items-center justify-between gap-4 border-t border-slate-200 pt-4">
          {prevLesson ? (
            <button
              type="button"
              onClick={() => {
                onSelectLesson(prevLesson.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="truncate max-w-[180px] sm:max-w-xs">{prevLesson.judul}</span>
            </button>
          ) : (
            <div />
          )}

          {nextLesson && (
            <button
              type="button"
              onClick={() => {
                onSelectLesson(nextLesson.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <span className="truncate max-w-[180px] sm:max-w-xs">{nextLesson.judul}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const AksiNyataPanel: React.FC<{
  lesson: LmsLesson;
  note: string;
  file: FileAttachment | null;
  onSave: (note: string, file: FileAttachment | null, claimPoints: boolean) => void;
}> = ({ lesson, note, file, onSave }) => {
  const [localNote, setLocalNote] = useState(note);
  const [localFile, setLocalFile] = useState<FileAttachment | null>(file);
  const [saved, setSaved] = useState(false);

  React.useEffect(() => {
    setLocalNote(note);
    setLocalFile(file);
  }, [note, file]);

  const handleSave = (claimPoints: boolean) => {
    onSave(localNote, localFile, claimPoints);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
      <div className="border-b border-slate-100 pb-3">
        <h3 className="font-display text-base font-semibold text-slate-900">
          Pengumpulan Aksi Nyata &amp; Klaim Poin Kompetensi
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Aksi nyata yang diunggah dapat langsung diklaim menjadi +{lesson.poinKompetensi || 8} Poin pada daftar RHK Pengembangan Kompetensi Anda.
        </p>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1.5">
          Deskripsi &amp; Refleksi Pelaksanaan Aksi Nyata
        </label>
        <textarea
          rows={4}
          value={localNote}
          onChange={(e) => {
            setLocalNote(e.target.value);
            setSaved(false);
          }}
          placeholder="Ceritakan langkah penerapan di kelas, umpan balik siswa/rekan sejawat, dan hasil pembelajaran yang diamati..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 mb-2">
          Dokumentasi / Sertifikat Aksi Nyata (PDF / Gambar / Tautan)
        </label>
        <FileUploadControl
          value={localFile}
          onChange={(att) => {
            setLocalFile(att);
            setSaved(false);
          }}
          label="Unggah Dokumen Aksi Nyata"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        {saved ? (
          <span className="text-sm font-medium text-green-700">
            Aksi nyata tersimpan dan disinkronkan ke RHK Kompetensi.
          </span>
        ) : (
          <span className="text-xs text-slate-500">
            Pastikan dokumentasi atau tautan bukti telah terlampir sebelum klaim poin.
          </span>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleSave(false)}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Simpan Draf Aksi Nyata
          </button>
          <button
            type="button"
            onClick={() => handleSave(true)}
            disabled={!localFile}
            className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 disabled:bg-slate-300 disabled:cursor-not-allowed"
          >
            Kirim &amp; Klaim +{lesson.poinKompetensi || 8} Poin RHK
          </button>
        </div>
      </div>
    </section>
  );
};
