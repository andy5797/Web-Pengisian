/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Printer,
  X,
} from 'lucide-react';
import { DokumenWajibItem, GtkRecord, NavSection, SubmissionStatus } from './types/gtk';
import { createBlankGtkRecord, createSampleGtkRecord } from './data/gtkCatalog';
import { ALL_LMS_LESSONS, LMS_UNITS } from './data/lmsCatalog';
import {
  computeCompletionSummary,
  formatFullName,
  isLessonCompleted,
  loadGtkRecords,
  saveGtkRecords,
} from './utils/storage';
import { BerandaSection } from './components/BerandaSection';
import { RuangBelajarLmsSection } from './components/RuangBelajarLmsSection';
import { KatalogPelatihanSection } from './components/KatalogPelatihanSection';
import { NilaiRekapLmsSection } from './components/NilaiRekapLmsSection';

interface NavItem {
  id: NavSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'beranda', label: 'Beranda LMS', icon: LayoutDashboard },
  { id: 'ruang-belajar', label: 'Ruang Modul & Pengisian', icon: BookOpen },
  { id: 'katalog-pelatihan', label: 'Katalog & Silabus', icon: Compass },
  { id: 'nilai-rekap', label: 'Nilai, Sertifikat & SKP', icon: Award },
];

export default function App() {
  const initialState = useMemo(() => loadGtkRecords(), []);
  const [records, setRecords] = useState<GtkRecord[]>(initialState.records);
  const [activeId, setActiveId] = useState<string>(initialState.activeId);
  const [activeSection, setActiveSection] = useState<NavSection>('beranda');
  const [activeLessonId, setActiveLessonId] = useState<string>(ALL_LMS_LESSONS[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeRecord = useMemo(
    () => records.find((r) => r.id === activeId) || records[0],
    [records, activeId]
  );

  const summary = useMemo(() => computeCompletionSummary(activeRecord), [activeRecord]);

  useEffect(() => {
    saveGtkRecords(records, activeRecord.id);
  }, [records, activeRecord.id]);

  const updateActiveRecord = (updater: (prev: GtkRecord) => GtkRecord) => {
    setRecords((prev) =>
      prev.map((r) =>
        r.id === activeRecord.id
          ? { ...updater(r), terakhirDisimpan: new Date().toISOString() }
          : r
      )
    );
  };

  const handleCreateBlankRecord = (nama?: string) => {
    const blank = createBlankGtkRecord(nama);
    setRecords((prev) => [...prev, blank]);
    setActiveId(blank.id);
  };

  const handleResetSampleRecord = () => {
    const sample = createSampleGtkRecord();
    const newId = `gtk-sample-${Date.now()}`;
    const cloned: GtkRecord = { ...sample, id: newId };
    setRecords((prev) => [...prev, cloned]);
    setActiveId(cloned.id);
  };

  const handleDeleteRecord = (id: string) => {
    setRecords((prev) => {
      if (prev.length <= 1) return prev;
      const filtered = prev.filter((r) => r.id !== id);
      if (activeId === id) {
        setActiveId(filtered[0].id);
      }
      return filtered;
    });
  };

  const handleImportJsonRecord = (imported: GtkRecord) => {
    const existing = records.some((r) => r.id === imported.id);
    const nextRecord: GtkRecord = existing
      ? { ...imported, id: `gtk-import-${Date.now()}` }
      : imported;
    setRecords((prev) => [...prev, nextRecord]);
    setActiveId(nextRecord.id);
  };

  const handleNavigate = (section: NavSection, lessonId?: string) => {
    if (lessonId) {
      setActiveLessonId(lessonId);
    }
    setActiveSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setActiveSection('ruang-belajar');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeNavLabel = NAV_ITEMS.find((n) => n.id === activeSection)?.label || 'Beranda LMS';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      {/* Sidebar Desktop */}
      <aside className="no-print hidden lg:flex lg:w-[272px] lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200 bg-white">
        <div className="flex h-16 items-center gap-2.5 px-6 border-b border-slate-200">
          <GraduationCap className="h-5 w-5 text-blue-700 shrink-0" />
          <button
            type="button"
            onClick={() => handleNavigate('beranda')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Ruang GTK LMS
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <nav aria-label="Menu utama LMS Ruang GTK" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-blue-50 text-blue-800'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${isActive ? 'text-blue-700' : 'text-slate-400'}`}
                  />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Akses Cepat Daftar Modul LMS */}
          <div className="border-t border-slate-100 pt-4 space-y-2">
            <p className="px-3 text-xs font-semibold text-slate-500">Daftar Modul Kursus</p>
            <div className="space-y-1">
              {LMS_UNITS.map((unit) => {
                const doneCount = unit.pelajaran.filter((l) =>
                  isLessonCompleted(activeRecord, l)
                ).length;
                const isUnitActive =
                  activeSection === 'ruang-belajar' &&
                  unit.pelajaran.some((l) => l.id === activeLessonId);
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => handleOpenLesson(unit.pelajaran[0].id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                      isUnitActive
                        ? 'bg-slate-100 font-semibold text-slate-900'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span className="truncate">{unit.nomor}: {unit.kategori}</span>
                    <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0">
                      {doneCount}/{unit.pelajaran.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 p-4 space-y-2">
          <div className="space-y-0.5">
            <p className="text-xs font-medium text-slate-500">Peserta Aktif</p>
            <p className="truncate text-sm font-semibold text-slate-900">
              {formatFullName(activeRecord)}
            </p>
            <p className="truncate text-xs text-slate-500">
              {activeRecord.biodata.namaSatuanPendidikan || 'Satuan Pendidikan'}
            </p>
          </div>
          <div className="pt-1 flex items-center justify-between text-xs text-slate-600 tabular-nums">
            <span>Progres LMS</span>
            <span className="font-mono font-semibold text-blue-700">{summary.lmsPercent}%</span>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative flex w-72 max-w-[82vw] flex-col bg-white border-r border-slate-200">
            <div className="flex h-14 items-center justify-between px-5 border-b border-slate-200">
              <span className="font-display text-base font-bold text-slate-900">Ruang GTK LMS</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Tutup menu"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 p-3 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                      isActive ? 'bg-blue-50 text-blue-800' : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-[272px] min-w-0">
        {/* Top Bar Contract */}
        <header className="no-print sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden shrink-0"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <span className="font-medium text-slate-500 hidden sm:inline whitespace-nowrap">
                Ruang GTK LMS
              </span>
              <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="truncate font-semibold text-slate-900">{activeNavLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {records.length > 1 && (
              <select
                aria-label="Pilih Peserta GTK Aktif"
                value={activeRecord.id}
                onChange={(e) => setActiveId(e.target.value)}
                className="hidden md:block max-w-[200px] truncate rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-blue-700 focus:outline-none"
              >
                {records.map((r) => (
                  <option key={r.id} value={r.id}>
                    {formatFullName(r)}
                  </option>
                ))}
              </select>
            )}

            <button
              type="button"
              onClick={() => handleNavigate('nilai-rekap')}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="h-3.5 w-3.5" />
              Nilai &amp; Cetak SKP
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-8">
          {activeSection === 'beranda' && (
            <BerandaSection
              record={activeRecord}
              allRecords={records}
              summary={summary}
              onNavigate={handleNavigate}
              onSelectRecord={(id) => setActiveId(id)}
              onCreateBlankRecord={handleCreateBlankRecord}
              onResetSampleRecord={handleResetSampleRecord}
              onDeleteRecord={handleDeleteRecord}
              onChangePeriode={(periode) =>
                updateActiveRecord((prev) => ({ ...prev, periodeAktif: periode }))
              }
            />
          )}

          {activeSection === 'ruang-belajar' && (
            <RuangBelajarLmsSection
              record={activeRecord}
              summary={summary}
              activeLessonId={activeLessonId}
              onSelectLesson={(lessonId) => setActiveLessonId(lessonId)}
              onUpdateRecord={updateActiveRecord}
              onImportJsonRecord={handleImportJsonRecord}
            />
          )}

          {activeSection === 'katalog-pelatihan' && (
            <KatalogPelatihanSection
              record={activeRecord}
              onOpenLesson={handleOpenLesson}
            />
          )}

          {activeSection === 'nilai-rekap' && (
            <NilaiRekapLmsSection
              record={activeRecord}
              summary={summary}
              onOpenLesson={handleOpenLesson}
              onUpdateDokumen={(dokumenWajib: DokumenWajibItem[]) =>
                updateActiveRecord((prev) => ({ ...prev, dokumenWajib }))
              }
              onUpdateSubmissionStatus={(statusPengajuan: SubmissionStatus) =>
                updateActiveRecord((prev) => ({ ...prev, statusPengajuan }))
              }
              onImportJsonRecord={handleImportJsonRecord}
            />
          )}
        </main>
      </div>
    </div>
  );
}
