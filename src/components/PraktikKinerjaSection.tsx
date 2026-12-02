import React, { useState } from 'react';
import { Check, CheckSquare, Save, Square } from 'lucide-react';
import { PraktikKinerja } from '../types/gtk';
import { INDIKATOR_PRAKTIK_KINERJA } from '../data/gtkCatalog';
import { FileUploadControl } from './FileUploadControl';

interface PraktikKinerjaSectionProps {
  praktik: PraktikKinerja;
  onSave: (updated: PraktikKinerja) => void;
}

const DIMENSI_FILTERS: Array<'Semua' | 'Manajemen Kelas' | 'Dukungan Psikologis' | 'Metode Pembelajaran'> = [
  'Semua',
  'Manajemen Kelas',
  'Dukungan Psikologis',
  'Metode Pembelajaran',
];

export const PraktikKinerjaSection: React.FC<PraktikKinerjaSectionProps> = ({ praktik, onSave }) => {
  const [form, setForm] = useState<PraktikKinerja>(praktik);
  const [dimensiFilter, setDimensiFilter] = useState<(typeof DIMENSI_FILTERS)[number]>('Semua');
  const [savedNotice, setSavedNotice] = useState(false);

  React.useEffect(() => {
    setForm(praktik);
  }, [praktik]);

  const selectedIndikator = INDIKATOR_PRAKTIK_KINERJA.find((i) => i.id === form.indikatorId);

  const visibleIndikator =
    dimensiFilter === 'Semua'
      ? INDIKATOR_PRAKTIK_KINERJA
      : INDIKATOR_PRAKTIK_KINERJA.filter((i) => i.dimensi === dimensiFilter);

  const handleSelectIndikator = (id: string) => {
    if (id === form.indikatorId) return;
    setForm((prev) => ({
      ...prev,
      indikatorId: id,
      fokusPerilakuTerpilih: [],
    }));
    setSavedNotice(false);
  };

  const toggleFokusPerilaku = (perilaku: string) => {
    setForm((prev) => {
      const exists = prev.fokusPerilakuTerpilih.includes(perilaku);
      return {
        ...prev,
        fokusPerilakuTerpilih: exists
          ? prev.fokusPerilakuTerpilih.filter((p) => p !== perilaku)
          : [...prev.fokusPerilakuTerpilih, perilaku],
      };
    });
    setSavedNotice(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Praktik Kinerja &amp; Observasi Kelas
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Pilih satu indikator Rapor Pendidikan sebagai fokus peningkatan praktik pembelajaran beserta jadwal observasi dan refleksi tindak lanjut.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          {savedNotice && (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-700">
              <Check className="h-4 w-4" />
              Praktik kinerja tersimpan
            </span>
          )}
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Save className="h-4 w-4" />
            Simpan Praktik Kinerja
          </button>
        </div>
      </div>

      {/* 1. Pemilihan 1 Indikator Praktik Pembelajaran */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900">
              01. Pilih Indikator Praktik Kinerja (Rapor Pendidikan)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Sesuai alur Ruang GTK, pilih 1 indikator utama yang paling relevan untuk ditingkatkan pada semester ini.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {DIMENSI_FILTERS.map((dim) => (
              <button
                key={dim}
                type="button"
                onClick={() => setDimensiFilter(dim)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  dimensiFilter === dim
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {dim}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {visibleIndikator.map((item) => {
            const active = form.indikatorId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectIndikator(item.id)}
                className={`text-left rounded-xl border p-4 transition-colors ${
                  active
                    ? 'border-blue-700 bg-blue-50/40'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-500">{item.dimensi}</p>
                    <h4 className="font-display text-sm font-semibold text-slate-900">{item.judul}</h4>
                    <p className="text-xs leading-relaxed text-slate-600">{item.deskripsi}</p>
                  </div>
                  <span
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      active
                        ? 'border-blue-700 bg-blue-700 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {active && <Check className="h-3 w-3" />}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Target Perilaku & Upaya Mempelajari */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="font-display text-base font-semibold text-slate-900">
            02. Target Perilaku &amp; Upaya Mempelajari
          </h3>
        </div>

        {selectedIndikator ? (
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-slate-700 mb-2">
                Pilih Fokus Perilaku yang Ingin Dipelajari untuk indikator{' '}
                <span className="font-semibold text-slate-900">{selectedIndikator.judul}</span> (pilih 1–3):
              </p>
              <div className="space-y-2">
                {selectedIndikator.fokusPerilaku.map((perilaku) => {
                  const checked = form.fokusPerilakuTerpilih.includes(perilaku);
                  return (
                    <button
                      key={perilaku}
                      type="button"
                      onClick={() => toggleFokusPerilaku(perilaku)}
                      className={`flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                        checked
                          ? 'border-blue-700 bg-blue-50/40 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      )}
                      <span>{perilaku}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Upaya Mempelajari Target Perilaku
              </label>
              <textarea
                rows={3}
                value={form.upayaMempelajari}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, upayaMempelajari: e.target.value }));
                  setSavedNotice(false);
                }}
                placeholder="Jelaskan cara Anda mempelajari target perilaku (misal: menyimak modul pelatihan mandiri, berdiskusi di komunitas belajar, atau melakukan simulasi mengajar)..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
              />
            </div>
          </div>
        ) : (
          <p className="text-sm text-slate-500">
            Silakan pilih salah satu Indikator Praktik Kinerja di atas terlebih dahulu untuk menampilkan daftar Fokus Perilaku.
          </p>
        )}
      </section>

      {/* 3. Persiapan & Jadwal Observasi Kelas */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="font-display text-base font-semibold text-slate-900">
            03. Jadwal &amp; Persiapan Observasi Kelas
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Status Observasi</label>
            <select
              value={form.statusObservasi}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  statusObservasi: e.target.value as PraktikKinerja['statusObservasi'],
                }))
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              <option value="Belum Dijadwalkan">Belum Dijadwalkan</option>
              <option value="Menunggu Observasi">Menunggu Observasi</option>
              <option value="Sudah Observasi">Sudah Observasi</option>
              <option value="Tindak Lanjut Selesai">Tindak Lanjut Selesai</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Tanggal Observasi</label>
            <input
              type="date"
              value={form.tanggalObservasi}
              onChange={(e) => setForm((prev) => ({ ...prev, tanggalObservasi: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Jenjang / Kelas</label>
            <input
              type="text"
              value={form.kelasJenjang}
              onChange={(e) => setForm((prev) => ({ ...prev, kelasJenjang: e.target.value }))}
              placeholder="Contoh: Kelas V-B / X IPA 2"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Mata Pelajaran</label>
            <input
              type="text"
              value={form.mataPelajaranObservasi}
              onChange={(e) => setForm((prev) => ({ ...prev, mataPelajaranObservasi: e.target.value }))}
              placeholder="Contoh: IPAS / Matematika"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Topik / Materi Pembelajaran</label>
            <input
              type="text"
              value={form.topikMateri}
              onChange={(e) => setForm((prev) => ({ ...prev, topikMateri: e.target.value }))}
              placeholder="Materi pokok yang diajarkan saat observasi"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Catatan Persiapan untuk Kepala Sekolah / Observer
            </label>
            <input
              type="text"
              value={form.catatanPraObservasi}
              onChange={(e) => setForm((prev) => ({ ...prev, catatanPraObservasi: e.target.value }))}
              placeholder="Catatan tambahan (jam ke-, kebutuhan khusus, dll.)"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>

          <div className="md:col-span-4 pt-1">
            <label className="block text-xs font-medium text-slate-700 mb-2">
              Dokumen Persiapan Observasi (Modul Ajar / RPP)
            </label>
            <FileUploadControl
              value={form.modulAjar}
              onChange={(att) => setForm((prev) => ({ ...prev, modulAjar: att }))}
              label="Unggah Modul Ajar / RPP"
            />
          </div>
        </div>
      </section>

      {/* 4. Refleksi & Rencana Tindak Lanjut Pasca-Observasi */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="font-display text-base font-semibold text-slate-900">
            04. Refleksi &amp; Rencana Tindak Lanjut Pasca-Observasi
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Tantangan yang Dihadapi Saat Praktik Pembelajaran
            </label>
            <textarea
              rows={3}
              value={form.refleksiTantangan}
              onChange={(e) => setForm((prev) => ({ ...prev, refleksiTantangan: e.target.value }))}
              placeholder="Tuliskan refleksi jujur mengenai kendala atau dinamika kelas selama observasi..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Tujuan &amp; Rencana Tindak Lanjut Perbaikan
            </label>
            <textarea
              rows={3}
              value={form.rencanaTindakLanjut}
              onChange={(e) => setForm((prev) => ({ ...prev, rencanaTindakLanjut: e.target.value }))}
              placeholder="Langkah konkret peningkatan kualitas pembelajaran setelah berdiskusi dengan Kepala Sekolah..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Kebutuhan Dukungan</label>
            <input
              type="text"
              value={form.dukunganDibutuhkan}
              onChange={(e) => setForm((prev) => ({ ...prev, dukunganDibutuhkan: e.target.value }))}
              placeholder="Contoh: Pendampingan rekan sejawat / akses sumber belajar"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Periode Pelaksanaan Tindak Lanjut</label>
            <input
              type="text"
              value={form.periodeTindakLanjut}
              onChange={(e) => setForm((prev) => ({ ...prev, periodeTindakLanjut: e.target.value }))}
              placeholder="Contoh: April – Mei 2026"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
        </div>
      </section>

      <div className="flex items-center justify-end gap-3">
        {savedNotice && (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-700">
            <Check className="h-4 w-4" />
            Data praktik kinerja disimpan
          </span>
        )}
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800 transition-colors"
        >
          <Save className="h-4 w-4" />
          Simpan Praktik Kinerja
        </button>
      </div>
    </form>
  );
};
