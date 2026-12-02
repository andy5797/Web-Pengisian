import React, { useMemo, useState } from 'react';
import { Minus, Plus, Search, Trash2, X } from 'lucide-react';
import { EvidenceStatus, RhkKompetensiItem } from '../types/gtk';
import { KATALOG_RHK_KOMPETENSI, RhkKompetensiCatalogOption } from '../data/gtkCatalog';
import { FileUploadControl } from './FileUploadControl';

interface PengembanganKompetensiSectionProps {
  items: RhkKompetensiItem[];
  onChange: (updated: RhkKompetensiItem[]) => void;
}

export const PengembanganKompetensiSection: React.FC<PengembanganKompetensiSectionProps> = ({
  items,
  onChange,
}) => {
  const [showCatalogModal, setShowCatalogModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'semua' | EvidenceStatus>('semua');

  const totalPoin = useMemo(
    () => items.reduce((acc, item) => acc + item.poinPerKegiatan * item.targetKuantitas, 0),
    [items]
  );
  const targetMinimal = 32;
  const progressPct = Math.min(100, Math.round((totalPoin / targetMinimal) * 100));

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesStatus = statusFilter === 'semua' || item.status === statusFilter;
      const matchesQuery =
        !searchQuery.trim() ||
        item.judulRhk.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.buktiDukungJenis.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [items, searchQuery, statusFilter]);

  const handleAddFromCatalog = (cat: RhkKompetensiCatalogOption) => {
    const newItem: RhkKompetensiItem = {
      id: `rhk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      katalogId: cat.id,
      judulRhk: cat.judul,
      buktiDukungJenis: cat.buktiDukung,
      poinPerKegiatan: cat.poin,
      targetKuantitas: 1,
      catatanRealisasi: '',
      status: 'belum',
      lampiran: null,
    };
    onChange([...items, newItem]);
    setShowCatalogModal(false);
  };

  const updateItem = (id: string, patch: Partial<RhkKompetensiItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Pengembangan Kompetensi (RHK)
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Susun Rencana Hasil Kerja pengembangan kompetensi dengan target minimal 32 poin per semester sesuai Perdirjen GTK.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCatalogModal(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="h-4 w-4" />
          Tambah RHK Kompetensi
        </button>
      </div>

      {/* Ringkasan Poin */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Total Poin Direncanakan</p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-bold text-slate-900 tabular-nums">{totalPoin}</span>
              <span className="text-sm text-slate-500 tabular-nums">/ {targetMinimal} Poin minimal per semester</span>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <p
              className={`text-sm font-semibold ${
                totalPoin >= targetMinimal ? 'text-green-700' : 'text-amber-700'
              }`}
            >
              {totalPoin >= targetMinimal
                ? 'Sudah memenuhi ekspektasi minimal (≥ 32 Poin)'
                : `Masih kurang ${targetMinimal - totalPoin} poin untuk mencapai batas minimal`}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
              {items.length} rencana hasil kerja aktif
            </p>
          </div>
        </div>
        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              totalPoin >= targetMinimal ? 'bg-green-600' : 'bg-blue-700'
            }`}
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </section>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul RHK atau jenis bukti dukung..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 self-start">
          {(
            [
              { id: 'semua', label: 'Semua' },
              { id: 'belum', label: 'Belum Diisi' },
              { id: 'proses', label: 'Dalam Proses' },
              { id: 'selesai', label: 'Selesai' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Daftar RHK */}
      {items.length === 0 ? (
        <section className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-3">
          <h3 className="font-display text-base font-semibold text-slate-900">
            Belum ada RHK Pengembangan Kompetensi
          </h3>
          <p className="mx-auto max-w-md text-sm text-slate-600">
            Tambahkan kegiatan pelatihan mandiri, observasi rekan sejawat, seminar, atau penggerak komunitas belajar untuk memenuhi target 32 poin.
          </p>
          <button
            type="button"
            onClick={() => setShowCatalogModal(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
          >
            <Plus className="h-4 w-4" />
            Pilih RHK Pertama
          </button>
        </section>
      ) : filteredItems.length === 0 ? (
        <section className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          Tidak ada item RHK yang cocok dengan filter pencarian saat ini.
        </section>
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item, idx) => {
            const subtotal = item.poinPerKegiatan * item.targetKuantitas;
            return (
              <section
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-1.5 max-w-3xl">
                    <p className="text-xs font-medium text-slate-500 tabular-nums">
                      RHK {idx + 1}
                      <span aria-hidden="true"> · </span>
                      {item.poinPerKegiatan} Poin / kegiatan
                      <span aria-hidden="true"> · </span>
                      Bukti Dukung: {item.buktiDukungJenis}
                    </p>
                    <h3 className="font-display text-base font-semibold text-slate-900 leading-snug">
                      {item.judulRhk}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {/* Kuantitas stepper */}
                    <div className="flex items-center rounded-lg border border-slate-300 bg-slate-50">
                      <button
                        type="button"
                        onClick={() =>
                          updateItem(item.id, {
                            targetKuantitas: Math.max(1, item.targetKuantitas - 1),
                          })
                        }
                        aria-label="Kurangi target kuantitas"
                        className="px-2.5 py-1.5 text-slate-700 hover:bg-slate-200 rounded-l-lg"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 font-mono text-xs font-semibold text-slate-900 tabular-nums">
                        {item.targetKuantitas} keg.
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateItem(item.id, {
                            targetKuantitas: Math.min(10, item.targetKuantitas + 1),
                          })
                        }
                        aria-label="Tambah target kuantitas"
                        className="px-2.5 py-1.5 text-slate-700 hover:bg-slate-200 rounded-r-lg"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="text-right min-w-[74px]">
                      <p className="font-mono text-base font-bold text-blue-700 tabular-nums">
                        {subtotal} Poin
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label="Hapus RHK"
                      className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Catatan Realisasi / Nama Kegiatan
                    </label>
                    <input
                      type="text"
                      value={item.catatanRealisasi}
                      onChange={(e) => updateItem(item.id, { catatanRealisasi: e.target.value })}
                      placeholder="Contoh: Topik Kurikulum Merdeka & Webinar Kombel"
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                    />
                  </div>

                  <div className="lg:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">Status</label>
                    <select
                      value={item.status}
                      onChange={(e) =>
                        updateItem(item.id, { status: e.target.value as EvidenceStatus })
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                    >
                      <option value="belum">Belum Diisi</option>
                      <option value="proses">Dalam Proses</option>
                      <option value="selesai">Selesai</option>
                    </select>
                  </div>

                  <div className="lg:col-span-5">
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Unggah Bukti Dukung ({item.buktiDukungJenis})
                    </label>
                    <FileUploadControl
                      compact
                      value={item.lampiran}
                      onChange={(att) =>
                        updateItem(item.id, {
                          lampiran: att,
                          status: att ? 'selesai' : item.status,
                        })
                      }
                      label="Unggah Sertifikat / Bukti"
                    />
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Modal Katalog RHK Resmi Ruang GTK */}
      {showCatalogModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-rhk-title"
        >
          <div className="flex max-h-[85vh] w-full max-w-3xl flex-col rounded-xl border border-slate-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <h3 id="modal-rhk-title" className="font-display text-lg font-semibold text-slate-900">
                  Pilih RHK Pengembangan Kompetensi
                </h3>
                <p className="text-xs text-slate-500">
                  Daftar kegiatan pengembangan kompetensi dan bobot poin resmi sesuai Ruang GTK.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCatalogModal(false)}
                aria-label="Tutup katalog RHK"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto divide-y divide-slate-100 p-2">
              {KATALOG_RHK_KOMPETENSI.map((cat) => (
                <div
                  key={cat.id}
                  className="flex flex-col gap-3 rounded-lg p-4 hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-500">
                      {cat.kategori}
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono font-semibold text-blue-700 tabular-nums">
                        {cat.poin} Poin
                      </span>
                      <span aria-hidden="true"> · </span>
                      Bukti: {cat.buktiDukung}
                    </p>
                    <p className="text-sm font-medium text-slate-900">{cat.judul}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAddFromCatalog(cat)}
                    className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    Tambahkan
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
