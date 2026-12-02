import React, { useRef, useState } from 'react';
import { Camera, Check, AlertCircle, Save } from 'lucide-react';
import { BiodataGtk } from '../types/gtk';
import {
  AGAMA_OPTIONS,
  JABATAN_FUNGSIONAL_OPTIONS,
  JENJANG_OPTIONS,
  PANGKAT_GOLONGAN_OPTIONS,
  PENDIDIKAN_TERAKHIR_OPTIONS,
  STATUS_KEPEGAWAIAN_OPTIONS,
} from '../data/gtkCatalog';

interface BiodataSectionProps {
  biodata: BiodataGtk;
  onSave: (updated: BiodataGtk) => void;
}

export const BiodataSection: React.FC<BiodataSectionProps> = ({ biodata, onSave }) => {
  const [form, setForm] = useState<BiodataGtk>(biodata);
  const [savedNotice, setSavedNotice] = useState(false);
  const [imgError, setImgError] = useState(false);
  const photoInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    setForm(biodata);
    setImgError(false);
  }, [biodata]);

  const updateField = <K extends keyof BiodataGtk>(key: K, value: BiodataGtk[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSavedNotice(false);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('fotoUrl', reader.result);
        setImgError(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const nikValid = !form.nik || /^\d{16}$/.test(form.nik.trim());
  const nuptkValid = !form.nuptk || /^\d{16}$/.test(form.nuptk.trim());
  const nipValid = !form.nip || /^\d{18}$/.test(form.nip.trim());
  const npsnValid = !form.npsn || /^\d{8}$/.test(form.npsn.trim());

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Data Diri &amp; Kepegawaian GTK
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Pastikan data identitas, akun belajar.id, pangkat/golongan, dan unit kerja sesuai dengan data Dapodik &amp; BKN.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          {savedNotice && (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-700">
              <Check className="h-4 w-4" />
              Biodata tersimpan
            </span>
          )}
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Save className="h-4 w-4" />
            Simpan Data GTK
          </button>
        </div>
      </div>

      {/* Bagian A: Identitas Pribadi & Foto */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="font-display text-base font-semibold text-slate-900">
            01. Identitas Pribadi &amp; Nomor Registrasi
          </h3>
        </div>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          {form.fotoUrl && !imgError ? (
            <img
              src={form.fotoUrl}
              alt={form.namaLengkap || 'Foto GTK'}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-20 w-20 rounded-xl border border-slate-200 object-cover shrink-0"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-lg font-bold text-slate-500 shrink-0">
              {(form.namaLengkap || 'GT')
                .split(' ')
                .slice(0, 2)
                .map((w) => w[0]?.toUpperCase() || '')
                .join('')}
            </div>
          )}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => photoInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
              >
                <Camera className="h-3.5 w-3.5" />
                Unggah Foto Profil
              </button>
              {form.fotoUrl && (
                <button
                  type="button"
                  onClick={() => updateField('fotoUrl', '')}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  Hapus Foto
                </button>
              )}
              <input
                ref={photoInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </div>
            <p className="text-xs text-slate-500">
              Format JPG atau PNG, rasio 1:1 disarankan dengan latar belakang rapi.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          <div className="md:col-span-1">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Gelar Depan</label>
            <input
              type="text"
              value={form.gelarDepan}
              onChange={(e) => updateField('gelarDepan', e.target.value)}
              placeholder="Dr. / Drs."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div className="md:col-span-3">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Nama Lengkap (Tanpa Gelar) <span className="text-red-700">*</span>
            </label>
            <input
              type="text"
              required
              value={form.namaLengkap}
              onChange={(e) => updateField('namaLengkap', e.target.value)}
              placeholder="Contoh: Ratna Dewi Kusuma"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Gelar Belakang</label>
            <input
              type="text"
              value={form.gelarBelakang}
              onChange={(e) => updateField('gelarBelakang', e.target.value)}
              placeholder="S.Pd., M.Pd."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              NIK (16 Digit) <span className="text-red-700">*</span>
            </label>
            <input
              type="text"
              maxLength={16}
              value={form.nik}
              onChange={(e) => updateField('nik', e.target.value.replace(/\D/g, ''))}
              placeholder="3171024805890004"
              className={`w-full rounded-lg border px-3 py-2 font-mono text-sm tabular-nums focus:outline-none ${
                nikValid ? 'border-slate-300 focus:border-blue-700' : 'border-red-400 focus:border-red-600'
              }`}
            />
            {!nikValid && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                <AlertCircle className="h-3 w-3" /> NIK harus tepat 16 digit angka
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">NUPTK (16 Digit)</label>
            <input
              type="text"
              maxLength={16}
              value={form.nuptk}
              onChange={(e) => updateField('nuptk', e.target.value.replace(/\D/g, ''))}
              placeholder="4850767668210012"
              className={`w-full rounded-lg border px-3 py-2 font-mono text-sm tabular-nums focus:outline-none ${
                nuptkValid ? 'border-slate-300 focus:border-blue-700' : 'border-red-400 focus:border-red-600'
              }`}
            />
            {!nuptkValid && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                <AlertCircle className="h-3 w-3" /> NUPTK harus 16 digit angka
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">NIP / NIPPPK (18 Digit)</label>
            <input
              type="text"
              maxLength={18}
              value={form.nip}
              onChange={(e) => updateField('nip', e.target.value.replace(/\D/g, ''))}
              placeholder="198905182015032004"
              className={`w-full rounded-lg border px-3 py-2 font-mono text-sm tabular-nums focus:outline-none ${
                nipValid ? 'border-slate-300 focus:border-blue-700' : 'border-red-400 focus:border-red-600'
              }`}
            />
            {!nipValid && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                <AlertCircle className="h-3 w-3" /> NIP/NIPPPK terdiri dari 18 digit angka
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Tempat Lahir <span className="text-red-700">*</span>
            </label>
            <input
              type="text"
              value={form.tempatLahir}
              onChange={(e) => updateField('tempatLahir', e.target.value)}
              placeholder="Contoh: Yogyakarta"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Tanggal Lahir <span className="text-red-700">*</span>
            </label>
            <input
              type="date"
              value={form.tanggalLahir}
              onChange={(e) => updateField('tanggalLahir', e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 tabular-nums focus:border-blue-700 focus:outline-none"
            />
          </div>

          <div className="md:col-span-1">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Jenis Kelamin</label>
            <select
              value={form.jenisKelamin}
              onChange={(e) => updateField('jenisKelamin', e.target.value as 'Laki-laki' | 'Perempuan')}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              <option value="Perempuan">Perempuan</option>
              <option value="Laki-laki">Laki-laki</option>
            </select>
          </div>

          <div className="md:col-span-1">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Agama</label>
            <select
              value={form.agama}
              onChange={(e) => updateField('agama', e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {AGAMA_OPTIONS.map((ag) => (
                <option key={ag} value={ag}>
                  {ag}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-6">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Alamat Domisili</label>
            <input
              type="text"
              value={form.alamatDomisili}
              onChange={(e) => updateField('alamatDomisili', e.target.value)}
              placeholder="Alamat lengkap tempat tinggal saat ini"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Bagian B: Akun belajar.id & Kontak */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="font-display text-base font-semibold text-slate-900">
            02. Akun belajar.id &amp; Kontak Aktif
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Akun Email belajar.id <span className="text-red-700">*</span>
            </label>
            <input
              type="email"
              value={form.emailBelajarId}
              onChange={(e) => updateField('emailBelajarId', e.target.value)}
              placeholder="nama@guru.sd.belajar.id"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Email Pribadi</label>
            <input
              type="email"
              value={form.emailPribadi}
              onChange={(e) => updateField('emailPribadi', e.target.value)}
              placeholder="email@gmail.com"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Nomor HP / WhatsApp <span className="text-red-700">*</span>
            </label>
            <input
              type="tel"
              value={form.nomorTelepon}
              onChange={(e) => updateField('nomorTelepon', e.target.value)}
              placeholder="0812xxxxxxxx"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Bagian C: Data Kepegawaian & Penugasan */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="font-display text-base font-semibold text-slate-900">
            03. Data Kepegawaian &amp; Satuan Pendidikan
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Status Kepegawaian</label>
            <select
              value={form.statusKepegawaian}
              onChange={(e) => updateField('statusKepegawaian', e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {STATUS_KEPEGAWAIAN_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Pangkat / Golongan Ruang</label>
            <select
              value={form.pangkatGolongan}
              onChange={(e) => updateField('pangkatGolongan', e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {PANGKAT_GOLONGAN_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Jabatan Fungsional</label>
            <select
              value={form.jabatanFungsional}
              onChange={(e) => updateField('jabatanFungsional', e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {JABATAN_FUNGSIONAL_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">TMT Pengangkatan</label>
            <input
              type="date"
              value={form.tmtPengangkatan}
              onChange={(e) => updateField('tmtPengangkatan', e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Nama Satuan Pendidikan <span className="text-red-700">*</span>
            </label>
            <input
              type="text"
              value={form.namaSatuanPendidikan}
              onChange={(e) => updateField('namaSatuanPendidikan', e.target.value)}
              placeholder="Contoh: SDN 01 Menteng"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              NPSN (8 Digit) <span className="text-red-700">*</span>
            </label>
            <input
              type="text"
              maxLength={8}
              value={form.npsn}
              onChange={(e) => updateField('npsn', e.target.value.replace(/\D/g, ''))}
              placeholder="20100214"
              className={`w-full rounded-lg border px-3 py-2 font-mono text-sm tabular-nums focus:outline-none ${
                npsnValid ? 'border-slate-300 focus:border-blue-700' : 'border-red-400 focus:border-red-600'
              }`}
            />
            {!npsnValid && (
              <p className="mt-1 text-xs text-red-700">NPSN harus 8 digit angka</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Jenjang Pendidikan</label>
            <select
              value={form.jenjang}
              onChange={(e) => updateField('jenjang', e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {JENJANG_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Kabupaten / Kota <span className="text-red-700">*</span>
            </label>
            <input
              type="text"
              value={form.kabupatenKota}
              onChange={(e) => updateField('kabupatenKota', e.target.value)}
              placeholder="Contoh: Kota Jakarta Pusat"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Provinsi <span className="text-red-700">*</span>
            </label>
            <input
              type="text"
              value={form.provinsi}
              onChange={(e) => updateField('provinsi', e.target.value)}
              placeholder="Contoh: DKI Jakarta"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Mata Pelajaran / Bidang Tugas Utama <span className="text-red-700">*</span>
            </label>
            <input
              type="text"
              value={form.mataPelajaran}
              onChange={(e) => updateField('mataPelajaran', e.target.value)}
              placeholder="Contoh: Guru Kelas V / Matematika"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Beban Mengajar (JP/Minggu)</label>
            <input
              type="number"
              min={0}
              max={48}
              value={form.bebanMengajarJp}
              onChange={(e) => updateField('bebanMengajarJp', Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Bagian D: Pendidikan & Sertifikasi Pendidik */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="font-display text-base font-semibold text-slate-900">
            04. Riwayat Pendidikan Terakhir &amp; Sertifikasi Pendidik
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Kualifikasi Pendidikan</label>
            <select
              value={form.pendidikanTerakhir}
              onChange={(e) => updateField('pendidikanTerakhir', e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              {PENDIDIKAN_TERAKHIR_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Program Studi / Jurusan</label>
            <input
              type="text"
              value={form.programStudi}
              onChange={(e) => updateField('programStudi', e.target.value)}
              placeholder="Pendidikan Guru Sekolah Dasar"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Perguruan Tinggi</label>
            <input
              type="text"
              value={form.perguruanTinggi}
              onChange={(e) => updateField('perguruanTinggi', e.target.value)}
              placeholder="Universitas Negeri Jakarta"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Tahun Lulus</label>
            <input
              type="text"
              maxLength={4}
              value={form.tahunLulus}
              onChange={(e) => updateField('tahunLulus', e.target.value.replace(/\D/g, ''))}
              placeholder="2021"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-blue-700 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Status Sertifikasi Pendidik</label>
            <select
              value={form.statusSertifikasi}
              onChange={(e) =>
                updateField('statusSertifikasi', e.target.value as BiodataGtk['statusSertifikasi'])
              }
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
            >
              <option value="Sudah Sertifikasi">Sudah Sertifikasi</option>
              <option value="Dalam Proses PPG">Dalam Proses PPG</option>
              <option value="Belum Sertifikasi">Belum Sertifikasi</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Nomor Registrasi Guru (NRG)</label>
            <input
              type="text"
              value={form.nrg}
              onChange={(e) => updateField('nrg', e.target.value)}
              disabled={form.statusSertifikasi !== 'Sudah Sertifikasi'}
              placeholder="180271920045"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums text-slate-900 disabled:bg-slate-100 disabled:text-slate-400 focus:border-blue-700 focus:outline-none"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Nomor Sertifikat Pendidik (Serdik)</label>
            <input
              type="text"
              value={form.nomorSertifikatPendidik}
              onChange={(e) => updateField('nomorSertifikatPendidik', e.target.value)}
              disabled={form.statusSertifikasi !== 'Sudah Sertifikasi'}
              placeholder="00201829104821"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums text-slate-900 disabled:bg-slate-100 disabled:text-slate-400 focus:border-blue-700 focus:outline-none"
            />
          </div>
        </div>
      </section>

      <div className="flex items-center justify-end gap-3">
        {savedNotice && (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-700">
            <Check className="h-4 w-4" />
            Perubahan data GTK berhasil disimpan
          </span>
        )}
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800 transition-colors"
        >
          <Save className="h-4 w-4" />
          Simpan Perubahan Biodata
        </button>
      </div>
    </form>
  );
};
