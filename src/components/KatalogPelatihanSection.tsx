import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  Search,
  Sparkles,
} from 'lucide-react';
import { GtkRecord, LmsUnit } from '../types/gtk';
import { LMS_UNITS } from '../data/lmsCatalog';
import { isLessonCompleted } from '../utils/storage';

interface KatalogPelatihanSectionProps {
  record: GtkRecord;
  onOpenLesson: (lessonId: string) => void;
}

const KATEGORI_FILTERS: Array<'Semua' | LmsUnit['kategori']> = [
  'Semua',
  'Orientasi & Profil',
  'Praktik Pembelajaran',
  'Pelatihan Mandiri',
  'Perilaku & Tugas',
  'Evaluasi Akhir',
];

export const KatalogPelatihanSection: React.FC<KatalogPelatihanSectionProps> = ({
  record,
  onOpenLesson,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKategori, setSelectedKategori] =
    useState<(typeof KATEGORI_FILTERS)[number]>('Semua');

  const filteredUnits = useMemo(() => {
    return LMS_UNITS.filter((unit) => {
      const matchKategori =
        selectedKategori === 'Semua' || unit.kategori === selectedKategori;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        unit.judul.toLowerCase().includes(q) ||
        unit.deskripsi.toLowerCase().includes(q) ||
        unit.pelajaran.some((p) => p.judul.toLowerCase().includes(q));
      return matchKategori && matchSearch;
    });
  }, [searchQuery, selectedKategori]);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Katalog Modul &amp; Silabus Pelatihan Ruang GTK
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Jelajahi seluruh modul pembelajaran, kuis pemahaman, aksi nyata, serta tugas pengisian data Ruang GTK.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari modul, topik pelatihan, atau tugas..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
          {KATEGORI_FILTERS.map((kat) => (
            <button
              key={kat}
              type="button"
              onClick={() => setSelectedKategori(kat)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedKategori === kat
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      {filteredUnits.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
          Tidak ada modul LMS yang cocok dengan kata kunci pencarian Anda.
        </div>
      ) : (
        <div className="space-y-6">
          {filteredUnits.map((unit) => {
            const doneCount = unit.pelajaran.filter((l) => isLessonCompleted(record, l)).length;
            return (
              <section
                key={unit.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden"
              >
                <div className="flex flex-col gap-4 border-b border-slate-200 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1 max-w-3xl">
                    <p className="text-xs font-medium text-slate-500 tabular-nums">
                      {unit.nomor}
                      <span aria-hidden="true"> · </span>
                      {unit.kategori}
                      <span aria-hidden="true"> · </span>
                      Estimasi {unit.estimasiWaktu}
                      {unit.poinRhk ? (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span className="font-semibold text-blue-700">+{unit.poinRhk} Poin RHK</span>
                        </>
                      ) : null}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      {unit.judul}
                    </h3>
                    <p className="text-sm text-slate-600">{unit.deskripsi}</p>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
                    <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
                      {doneCount}/{unit.pelajaran.length} Aktivitas Selesai
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(unit.pelajaran[0].id)}
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 whitespace-nowrap"
                    >
                      Buka Modul
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="divide-y divide-slate-100">
                  {unit.pelajaran.map((lesson) => {
                    const done = isLessonCompleted(record, lesson);
                    const Icon =
                      lesson.tipe === 'materi'
                        ? BookOpen
                        : lesson.tipe === 'kuis'
                        ? HelpCircle
                        : lesson.tipe === 'aksi-nyata'
                        ? Sparkles
                        : ClipboardCheck;

                    return (
                      <div
                        key={lesson.id}
                        className="flex flex-col gap-3 px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between hover:bg-slate-50/70 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <Icon className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-slate-900">
                              <span className="font-mono text-xs text-slate-400 mr-2 tabular-nums">
                                {lesson.kode}
                              </span>
                              {lesson.judul}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                              {lesson.tipe === 'materi'
                                ? 'Materi Bacaan'
                                : lesson.tipe === 'kuis'
                                ? 'Kuis Interaktif'
                                : lesson.tipe === 'aksi-nyata'
                                ? 'Unggah Aksi Nyata'
                                : 'Tugas Pengisian Formulir'}
                              <span aria-hidden="true"> · </span>
                              {lesson.durasiMenit} menit
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                          {done ? (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Selesai
                            </span>
                          ) : (
                            <span className="text-xs text-slate-500">Belum selesai</span>
                          )}
                          <button
                            type="button"
                            onClick={() => onOpenLesson(lesson.id)}
                            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap"
                          >
                            Buka
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
