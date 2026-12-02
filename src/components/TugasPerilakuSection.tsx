import React, { useState } from 'react';
import { Check, Plus, Save, Trash2 } from 'lucide-react';
import { EvidenceStatus, PerilakuKerjaItem, TugasTambahanItem } from '../types/gtk';
import { BERAKHLAK_CATALOG, TUGAS_TAMBAHAN_OPTIONS } from '../data/gtkCatalog';
import { FileUploadControl } from './FileUploadControl';

interface TugasPerilakuSectionProps {
  tugasTambahan: TugasTambahanItem[];
  perilakuKerja: PerilakuKerjaItem[];
  onChangeTugas: (updated: TugasTambahanItem[]) => void;
  onSavePerilaku: (updated: PerilakuKerjaItem[]) => void;
  initialTab?: 'tugas' | 'perilaku';
}

export const TugasPerilakuSection: React.FC<TugasPerilakuSectionProps> = ({
  tugasTambahan,
  perilakuKerja,
  onChangeTugas,
  onSavePerilaku,
  initialTab = 'tugas',
}) => {
  const [activeTab, setActiveTab] = useState<'tugas' | 'perilaku'>(initialTab);
  const [localPerilaku, setLocalPerilaku] = useState<PerilakuKerjaItem[]>(perilakuKerja);
  const [savedNotice, setSavedNotice] = useState(false);

  React.useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  React.useEffect(() => {
    setLocalPerilaku(perilakuKerja);
  }, [perilakuKerja]);

  const handleAddTugas = () => {
    const newItem: TugasTambahanItem = {
      id: `tt-${Date.now()}`,
      jenisTugas: TUGAS_TAMBAHAN_OPTIONS[0],
      nomorSk: '',
      tanggalSk: '',
      pejabatPenetap: 'Kepala Sekolah',
      keterangan: '',
      status: 'belum',
      lampiran: null,
    };
    onChangeTugas([...tugasTambahan, newItem]);
  };

  const updateTugas = (id: string, patch: Partial<TugasTambahanItem>) => {
    onChangeTugas(tugasTambahan.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  };

  const removeTugas = (id: string) => {
    onChangeTugas(tugasTambahan.filter((t) => t.id !== id));
  };

  const updatePerilakuItem = (aspekId: string, patch: Partial<PerilakuKerjaItem>) => {
    setLocalPerilaku((prev) =>
      prev.map((item) => (item.aspekId === aspekId ? { ...item, ...patch } : item))
    );
    setSavedNotice(false);
  };

  const handleSavePerilakuForm = (e: React.FormEvent) => {
    e.preventDefault();
    onSavePerilaku(localPerilaku);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Tugas Tambahan &amp; Perilaku Kerja
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Catat SK tugas tambahan di satuan pendidikan serta pilih fokus indikator 7 nilai dasar ASN BerAKHLAK.
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 self-start">
          <button
            type="button"
            onClick={() => setActiveTab('tugas')}
            className={`rounded-md px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'tugas'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tugas Tambahan ({tugasTambahan.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('perilaku')}
            className={`rounded-md px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'perilaku'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Perilaku Kerja BerAKHLAK (7)
          </button>
        </div>
      </div>

      {activeTab === 'tugas' ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-600">
              Tugas tambahan bersifat opsional sesuai SK pembagian tugas di satuan pendidikan masing-masing.
            </p>
            <button
              type="button"
              onClick={handleAddTugas}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" />
              Tambah Tugas Tambahan
            </button>
          </div>

          {tugasTambahan.length === 0 ? (
            <section className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-3">
              <h3 className="font-display text-base font-semibold text-slate-900">
                Belum ada Tugas Tambahan yang dicatat
              </h3>
              <p className="mx-auto max-w-md text-sm text-slate-600">
                Jika Anda mengemban tugas seperti Wali Kelas, Pembina Ekstrakurikuler, Koordinator P5, atau Kepala Perpustakaan, tambahkan beserta SK Penugasannya.
              </p>
              <button
                type="button"
                onClick={handleAddTugas}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
              >
                <Plus className="h-4 w-4" />
                Tambah Tugas Tambahan
              </button>
            </section>
          ) : (
            <div className="space-y-4">
              {tugasTambahan.map((tugas, idx) => (
                <section
                  key={tugas.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <span className="font-display text-sm font-semibold text-slate-900 tabular-nums">
                      Tugas Tambahan {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeTugas(tugas.id)}
                      className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Hapus
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Jenis Tugas Tambahan (Sesuai Dapodik / Permendikbudristek)
                      </label>
                      <select
                        value={tugas.jenisTugas}
                        onChange={(e) => updateTugas(tugas.id, { jenisTugas: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                      >
                        {TUGAS_TAMBAHAN_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">Status Bukti Dukung</label>
                      <select
                        value={tugas.status}
                        onChange={(e) =>
                          updateTugas(tugas.id, { status: e.target.value as EvidenceStatus })
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                      >
                        <option value="belum">Belum Diunggah</option>
                        <option value="proses">Dalam Proses</option>
                        <option value="selesai">Lengkap / Terunggah</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">Nomor SK Penugasan</label>
                      <input
                        type="text"
                        value={tugas.nomorSk}
                        onChange={(e) => updateTugas(tugas.id, { nomorSk: e.target.value })}
                        placeholder="800/014/SDN01/I/2026"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">Tanggal SK</label>
                      <input
                        type="date"
                        value={tugas.tanggalSk}
                        onChange={(e) => updateTugas(tugas.id, { tanggalSk: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums text-slate-900 focus:border-blue-700 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">Pejabat Penetap SK</label>
                      <input
                        type="text"
                        value={tugas.pejabatPenetap}
                        onChange={(e) => updateTugas(tugas.id, { pejabatPenetap: e.target.value })}
                        placeholder="Kepala Sekolah / Kepala Dinas"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-3">
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Uraian Pelaksanaan / Keterangan
                      </label>
                      <input
                        type="text"
                        value={tugas.keterangan}
                        onChange={(e) => updateTugas(tugas.id, { keterangan: e.target.value })}
                        placeholder="Contoh: Wali Kelas V-B dengan 28 siswa & laporan akhir semester"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-3">
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Lampiran SK &amp; Laporan Pelaksanaan Tugas Tambahan
                      </label>
                      <FileUploadControl
                        compact
                        value={tugas.lampiran}
                        onChange={(att) =>
                          updateTugas(tugas.id, {
                            lampiran: att,
                            status: att ? 'selesai' : tugas.status,
                          })
                        }
                        label="Unggah SK Tugas Tambahan"
                      />
                    </div>
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      ) : (
        <form onSubmit={handleSavePerilakuForm} className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-600">
              Pilih indikator perilaku yang paling ingin Anda fokuskan dan wujudkan pada setiap aspek nilai dasar BerAKHLAK.
            </p>
            <div className="flex items-center gap-3 shrink-0">
              {savedNotice && (
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-700">
                  <Check className="h-4 w-4" />
                  Perilaku kerja tersimpan
                </span>
              )}
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 whitespace-nowrap"
              >
                <Save className="h-4 w-4" />
                Simpan Perilaku Kerja
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {BERAKHLAK_CATALOG.map((catalog, idx) => {
              const current = localPerilaku.find((p) => p.aspekId === catalog.aspekId) || {
                aspekId: catalog.aspekId,
                namaAspek: catalog.namaAspek,
                indikatorTerpilih: '',
                perwujudanTerpilih: '',
                catatanPenerapan: '',
              };

              return (
                <section
                  key={catalog.aspekId}
                  className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
                >
                  <div>
                    <p className="text-xs font-medium text-slate-500 tabular-nums">
                      Aspek 0{idx + 1} · Nilai Dasar BerAKHLAK
                    </p>
                    <h3 className="font-display text-base font-semibold text-slate-900 mt-0.5">
                      {catalog.namaAspek}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">{catalog.ringkasan}</p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Indikator Perilaku yang Difokuskan
                      </label>
                      <select
                        value={current.indikatorTerpilih}
                        onChange={(e) =>
                          updatePerilakuItem(catalog.aspekId, { indikatorTerpilih: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                      >
                        <option value="">-- Pilih Indikator Perilaku --</option>
                        {catalog.indikatorPilihan.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Bagaimana Anda Menerapkannya? (Perwujudan Perilaku)
                      </label>
                      <select
                        value={current.perwujudanTerpilih}
                        onChange={(e) =>
                          updatePerilakuItem(catalog.aspekId, { perwujudanTerpilih: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                      >
                        <option value="">-- Pilih Perwujudan Perilaku --</option>
                        {catalog.perwujudanPilihan.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Catatan Komitmen Penerapan (Opsional)
                      </label>
                      <input
                        type="text"
                        value={current.catatanPenerapan}
                        onChange={(e) =>
                          updatePerilakuItem(catalog.aspekId, { catatanPenerapan: e.target.value })
                        }
                        placeholder="Catatan spesifik penerapan perilaku kerja di sekolah..."
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                      />
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </form>
      )}
    </div>
  );
};
