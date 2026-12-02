import React, { useRef, useState } from 'react';
import { FileText, Link2, Trash2, Upload, ExternalLink } from 'lucide-react';
import { FileAttachment } from '../types/gtk';
import { formatFileSize } from '../utils/storage';

interface FileUploadControlProps {
  value?: FileAttachment | null;
  onChange: (attachment: FileAttachment | null) => void;
  label?: string;
  compact?: boolean;
}

export const FileUploadControl: React.FC<FileUploadControlProps> = ({
  value,
  onChange,
  label = 'Unggah Bukti Dukung',
  compact = false,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [linkError, setLinkError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const today = new Date().toISOString().slice(0, 10);
    onChange({
      namaFile: file.name,
      ukuranBytes: file.size,
      tipeMime: file.type || 'application/octet-stream',
      tautanUrl: '',
      diunggahPada: today,
    });
    e.target.value = '';
  };

  const handleSaveLink = () => {
    const trimmed = linkUrl.trim();
    if (!trimmed) {
      setLinkError('Masukkan tautan dokumen yang valid.');
      return;
    }
    try {
      const parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
      const today = new Date().toISOString().slice(0, 10);
      onChange({
        namaFile: parsed.hostname + parsed.pathname.slice(0, 28),
        ukuranBytes: 0,
        tipeMime: 'text/uri-list',
        tautanUrl: parsed.toString(),
        diunggahPada: today,
      });
      setLinkUrl('');
      setLinkError('');
      setShowLinkInput(false);
    } catch {
      setLinkError('Format tautan tidak valid. Contoh: https://drive.google.com/...');
    }
  };

  if (value) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
        <div className="flex min-w-0 items-center gap-2.5">
          <FileText className="h-4 w-4 shrink-0 text-blue-700" />
          <div className="min-w-0">
            <p className="truncate font-medium text-slate-900">{value.namaFile}</p>
            <p className="text-xs text-slate-500 tabular-nums">
              {value.ukuranBytes > 0 ? formatFileSize(value.ukuranBytes) : 'Tautan Eksternal'}
              <span aria-hidden="true"> · </span>
              Diunggah {value.diunggahPada}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {value.tautanUrl ? (
            <a
              href={value.tautanUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Buka
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap"
          >
            Ganti
          </button>
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-label="Hapus lampiran"
            className="rounded-md p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-700 transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={`inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-700 transition-colors whitespace-nowrap shrink-0 ${
            compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-sm'
          }`}
        >
          <Upload className="h-3.5 w-3.5 text-slate-500" />
          {label}
        </button>
        <button
          type="button"
          onClick={() => {
            setShowLinkInput((prev) => !prev);
            setLinkError('');
          }}
          className={`inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
            compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-sm'
          }`}
        >
          <Link2 className="h-3.5 w-3.5" />
          Tautkan URL
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {showLinkInput && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="url"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="https://drive.google.com/file/d/..."
              className="min-w-[220px] flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-blue-700 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleSaveLink}
              className="rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              Simpan Tautan
            </button>
            <button
              type="button"
              onClick={() => setShowLinkInput(false)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              Batal
            </button>
          </div>
          {linkError && <p className="text-xs text-red-700">{linkError}</p>}
        </div>
      )}
    </div>
  );
};
