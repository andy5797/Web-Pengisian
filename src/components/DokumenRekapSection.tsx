import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileUp,
  Printer,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { DokumenWajibItem, GtkRecord, SubmissionStatus } from '../types/gtk';
import { INDIKATOR_PRAKTIK_KINERJA } from '../data/gtkCatalog';
import { CompletionSummary, formatFullName } from '../utils/storage';
import { FileUploadControl } from './FileUploadControl';

interface DokumenRekapSectionProps {
  record: GtkRecord;
  summary: CompletionSummary;
  onUpdateDokumen: (updated: DokumenWajibItem[]) => void;
  onUpdateSubmissionStatus: (status: SubmissionStatus) => void;
  onImportJsonRecord: (imported: GtkRecord) => void;
}

export const DokumenRekapSection: React.FC<DokumenRekapSectionProps> = ({
  record,
  summary,
  onUpdateDokumen,
  onUpdateSubmissionStatus,
  onImportJsonRecord,
}) => {
  const importInputRef = useRef<HTMLInputElement>(null);
  const [importError, setImportError] = useState('');
  const [importSuccess, setImportSuccess] = useState('');

  const selectedIndikator = INDIKATOR_PRAKTIK_KINERJA.find(
    (i) => i.id === record.praktikKinerja.indikatorId
  );

  const updateDokumenItem = (id: string, patch: Partial<DokumenWajibItem>) => {
    onUpdateDokumen(record.dokumenWajib.map((d) => (d.id === id ? { ...d, ...patch } : d)));
  };

  const handleExportJson = () => {
    const dataStr = JSON.stringify(record, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const slugName = (record.biodata.namaLengkap || 'data-gtk')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    a.href = url;
    a.download = `ruang-gtk-${slugName}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError('');
    setImportSuccess('');
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as GtkRecord;
        if (!parsed || !parsed.biodata || !parsed.praktikKinerja) {
          setImportError('Format berkas JSON tidak sesuai dengan struktur data Ruang GTK.');
          return;
        }
        onImportJsonRecord({
          ...parsed,
          id: parsed.id || `gtk-import-${Date.now()}`,
          terakhirDisimpan: new Date().toISOString(),
        });
        setImportSuccess(`Data GTK "${parsed.biodata.namaLengkap || 'Tanpa Nama'}" berhasil diimpor.`);
      } catch {
        setImportError('Gagal membaca berkas JSON. Pastikan berkas tidak rusak.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-8">
      {/* Toolbar Tindakan (disembunyikan saat cetak PDF) */}
      <div className="no-print flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Dokumen Bukti Dukung &amp; Rekapitulasi SKP
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Lengkapi berkas wajib satuan pendidikan, simpan cadangan JSON, atau cetak rekap resmi Ruang GTK.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <FileUp className="h-3.5 w-3.5" />
            Impor JSON
          </button>
          <input
            ref={importInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportJson}
            className="hidden"
          />

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" />
            Ekspor JSON
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 whitespace-nowrap"
          >
            <Printer className="h-3.5 w-3.5" />
            Cetak / Simpan PDF
          </button>
        </div>
      </div>

      {importError && (
        <div className="no-print rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {importError}
        </div>
      )}
      {importSuccess && (
        <div className="no-print rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          {importSuccess}
        </div>
      )}

      {/* Bagian 1: Dokumen Wajib Satuan Pendidikan */}
      <section className="no-print rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="font-display text-base font-semibold text-slate-900">
            01. Berkas Bukti Dukung Utama
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Dokumen pendukung yang diperlukan Kepala Sekolah untuk memverifikasi kinerja semester berjalan.
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {record.dokumenWajib.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="space-y-1 max-w-xl">
                <p className="text-xs font-medium text-slate-500">
                  {doc.kategori}
                  <span aria-hidden="true"> · </span>
                  {doc.wajib ? 'Dokumen Wajib' : 'Pendukung'}
                  <span aria-hidden="true"> · </span>
                  <span
                    className={
                      doc.status === 'selesai'
                        ? 'text-green-700 font-semibold'
                        : doc.status === 'proses'
                        ? 'text-amber-700 font-semibold'
                        : 'text-slate-600'
                    }
                  >
                    {doc.status === 'selesai'
                      ? 'Terunggah'
                      : doc.status === 'proses'
                      ? 'Dalam Proses'
                      : 'Belum Diunggah'}
                  </span>
                </p>
                <h4 className="font-display text-sm font-semibold text-slate-900">{doc.namaDokumen}</h4>
                <p className="text-xs text-slate-600">{doc.deskripsi}</p>
              </div>

              <div className="lg:min-w-[340px]">
                <FileUploadControl
                  compact
                  value={doc.lampiran}
                  onChange={(att) =>
                    updateDokumenItem(doc.id, {
                      lampiran: att,
                      status: att ? 'selesai' : 'belum',
                    })
                  }
                  label="Unggah Dokumen"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bagian 2: Status Pengajuan ke Atasan / Kepala Sekolah */}
      <section className="no-print rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h3 className="font-display text-base font-semibold text-slate-900">
              02. Status Pengajuan Data &amp; Perencanaan Kinerja
            </h3>
            <p className="text-sm text-slate-600">
              Ubah status pengajuan setelah seluruh biodata, RHK, dan dokumen bukti dukung diperiksa.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onUpdateSubmissionStatus('draf')}
              className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                record.statusPengajuan === 'draf'
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              Simpan sebagai Draf
            </button>
            <button
              type="button"
              onClick={() => onUpdateSubmissionStatus('diajukan')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                record.statusPengajuan === 'diajukan'
                  ? 'border-blue-700 bg-blue-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Send className="h-3.5 w-3.5" />
              Ajukan ke Kepala Sekolah
            </button>
            <button
              type="button"
              onClick={() => onUpdateSubmissionStatus('disetujui')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                record.statusPengajuan === 'disetujui'
                  ? 'border-green-700 bg-green-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Tandai Disetujui
            </button>
          </div>
        </div>
      </section>

      {/* Bagian 3: Pratinjau Dokumen Rekapitulasi SKP & Data GTK (Print-Ready) */}
      <section className="rounded-xl border border-slate-200 bg-white p-8 space-y-6 print:border-0 print:p-0">
        <div className="flex flex-col gap-2 border-b-2 border-slate-900 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Dokumen Rekapitulasi Pengelolaan Data &amp; Kinerja Ruang GTK
            </p>
            <h3 className="font-display text-xl font-bold text-slate-900 mt-1">
              {formatFullName(record)}
            </h3>
            <p className="text-sm text-slate-600">
              {record.biodata.namaSatuanPendidikan || 'Satuan Pendidikan Belum Diisi'}
              <span aria-hidden="true"> · </span>
              {record.periodeAktif}
            </p>
          </div>
          <div className="text-left sm:text-right text-xs text-slate-600 tabular-nums">
            <p className="font-semibold text-slate-900">
              Status:{' '}
              {record.statusPengajuan === 'disetujui'
                ? 'Disetujui Atasan'
                : record.statusPengajuan === 'diajukan'
                ? 'Menunggu Persetujuan Atasan'
                : 'Draf Penyusunan'}
            </p>
            <p className="mt-0.5">Kelengkapan Total: {summary.overallPercent}%</p>
          </div>
        </div>

        {/* Ringkasan Biodata */}
        <div className="print-break-inside-avoid space-y-3">
          <h4 className="font-display text-sm font-bold text-slate-900">A. Identitas Pegawai &amp; Penugasan</h4>
          <div className="grid grid-cols-1 gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
            <div className="flex justify-between border-b border-slate-100 py-1.5 gap-4">
              <span className="text-slate-500">NIP / NIPPPK</span>
              <span className="font-mono text-slate-900 tabular-nums">{record.biodata.nip || '-'}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 py-1.5 gap-4">
              <span className="text-slate-500">NUPTK</span>
              <span className="font-mono text-slate-900 tabular-nums">{record.biodata.nuptk || '-'}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 py-1.5 gap-4">
              <span className="text-slate-500">Pangkat / Golongan</span>
              <span className="text-slate-900 text-right">{record.biodata.pangkatGolongan || '-'}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 py-1.5 gap-4">
              <span className="text-slate-500">Jabatan Fungsional</span>
              <span className="text-slate-900 text-right">{record.biodata.jabatanFungsional || '-'}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 py-1.5 gap-4">
              <span className="text-slate-500">Akun belajar.id</span>
              <span className="text-slate-900 text-right">{record.biodata.emailBelajarId || '-'}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 py-1.5 gap-4">
              <span className="text-slate-500">Beban Mengajar</span>
              <span className="font-mono text-slate-900 tabular-nums">
                {record.biodata.bebanMengajarJp} JP/minggu
              </span>
            </div>
          </div>
        </div>

        {/* Ringkasan Praktik Kinerja */}
        <div className="print-break-inside-avoid space-y-2">
          <h4 className="font-display text-sm font-bold text-slate-900">B. Praktik Kinerja (Rapor Pendidikan)</h4>
          <div className="rounded-lg border border-slate-200 p-4 text-sm space-y-2">
            <p className="font-semibold text-slate-900">
              Indikator: {selectedIndikator ? selectedIndikator.judul : 'Belum dipilih'}
            </p>
            <p className="text-slate-600">
              Jadwal Observasi: {record.praktikKinerja.tanggalObservasi || '-'}
              <span aria-hidden="true"> · </span>
              Kelas: {record.praktikKinerja.kelasJenjang || '-'}
              <span aria-hidden="true"> · </span>
              Mapel: {record.praktikKinerja.mataPelajaranObservasi || '-'}
            </p>
            {record.praktikKinerja.fokusPerilakuTerpilih.length > 0 && (
              <ul className="list-disc pl-5 text-xs text-slate-700 space-y-1">
                {record.praktikKinerja.fokusPerilakuTerpilih.map((fp) => (
                  <li key={fp}>{fp}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Tabel RHK Pengembangan Kompetensi */}
        <div className="print-break-inside-avoid space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="font-display text-sm font-bold text-slate-900">
              C. Rencana Hasil Kerja Pengembangan Kompetensi
            </h4>
            <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
              Total: {summary.totalPoinKompetensi} / 32 Poin
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-300 text-slate-600">
                  <th className="py-2 pr-3">No</th>
                  <th className="py-2 px-3">Rencana Hasil Kerja</th>
                  <th className="py-2 px-3 text-right">Target</th>
                  <th className="py-2 px-3 text-right">Poin</th>
                  <th className="py-2 pl-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {record.pengembanganKompetensi.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-4 text-center text-slate-500">
                      Belum ada RHK Pengembangan Kompetensi.
                    </td>
                  </tr>
                ) : (
                  record.pengembanganKompetensi.map((item, i) => (
                    <tr key={item.id}>
                      <td className="py-2 pr-3 font-mono tabular-nums text-slate-500">{i + 1}</td>
                      <td className="py-2 px-3 text-slate-900">{item.judulRhk}</td>
                      <td className="py-2 px-3 text-right font-mono tabular-nums whitespace-nowrap">
                        {item.targetKuantitas} keg.
                      </td>
                      <td className="py-2 px-3 text-right font-mono font-semibold tabular-nums whitespace-nowrap">
                        {item.poinPerKegiatan * item.targetKuantitas}
                      </td>
                      <td className="py-2 pl-3 text-right whitespace-nowrap">
                        {item.status === 'selesai' ? (
                          <span className="inline-flex items-center gap-1 text-green-700 font-medium">
                            <CheckCircle2 className="h-3 w-3" /> Selesai
                          </span>
                        ) : item.status === 'proses' ? (
                          <span className="text-amber-700 font-medium">Proses</span>
                        ) : (
                          <span className="text-slate-500">Belum</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tugas Tambahan & Perilaku Kerja */}
        <div className="print-break-inside-avoid grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <h4 className="font-display text-sm font-bold text-slate-900">D. Tugas Tambahan</h4>
            {record.tugasTambahan.length === 0 ? (
              <p className="text-xs text-slate-500">Tidak ada tugas tambahan yang dicatat.</p>
            ) : (
              <ul className="space-y-1.5 text-xs text-slate-700">
                {record.tugasTambahan.map((t) => (
                  <li key={t.id} className="border-b border-slate-100 pb-1.5">
                    <span className="font-semibold text-slate-900">{t.jenisTugas}</span>
                    {t.nomorSk ? (
                      <span className="block font-mono text-slate-500 tabular-nums">
                        SK: {t.nomorSk} ({t.tanggalSk || '-'})
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-2">
            <h4 className="font-display text-sm font-bold text-slate-900">E. Perilaku Kerja (BerAKHLAK)</h4>
            <ul className="space-y-1 text-xs text-slate-700">
              {record.perilakuKerja.map((p) => (
                <li key={p.aspekId} className="flex justify-between gap-3 border-b border-slate-100 pb-1">
                  <span className="font-medium text-slate-900">{p.namaAspek}</span>
                  <span className="text-slate-600 text-right truncate max-w-[260px]">
                    {p.perwujudanTerpilih || 'Belum dipilih'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
