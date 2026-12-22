import React, { useRef, useState } from 'react';
import { Upload, RotateCcw, Image as ImageIcon, Link2 } from 'lucide-react';

interface ImageUploadFieldProps {
  id: string;
  label: string;
  value: string;
  defaultValue?: string;
  onChange: (nextUrl: string) => void;
  presets?: { label: string; url: string }[];
  previewClassName?: string;
  helperText?: string;
}

function readAndCompressImage(file: File, maxWidth = 1280): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca berkas gambar.'));
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      if (file.type === 'image/svg+xml' || file.size < 250 * 1024) {
        resolve(dataUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / Math.max(img.width, 1));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const outType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(outType, 0.84));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  id,
  label,
  value,
  defaultValue,
  onChange,
  presets,
  previewClassName = 'h-32 w-full object-cover',
  helperText
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadError, setUploadError] = useState<string>('');

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Silakan pilih file gambar valid (PNG, JPG, WebP, SVG).');
      return;
    }
    setUploadError('');
    try {
      const result = await readAndCompressImage(file);
      onChange(result);
    } catch {
      setUploadError('Gagal memproses gambar. Coba file lain atau tempel URL gambar.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="block text-xs font-bold text-slate-700 dark:text-slate-300">
          {label}
        </label>
        {defaultValue && value !== defaultValue && (
          <button
            type="button"
            onClick={() => onChange(defaultValue)}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-400 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Default</span>
          </button>
        )}
      </div>

      {/* Live Preview Box */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 overflow-hidden flex items-center justify-center min-h-[96px]">
        {value ? (
          <img src={value} alt={label} className={previewClassName} />
        ) : (
          <div className="flex flex-col items-center gap-1 py-6 text-slate-400 text-xs">
            <ImageIcon className="w-6 h-6" />
            <span>Belum ada gambar dipilih</span>
          </div>
        )}
      </div>

      {/* Upload + URL Input Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          aria-label={`Unggah file untuk ${label}`}
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-amber-500 hover:bg-slate-800 dark:hover:bg-amber-400 text-white dark:text-slate-950 text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Unggah Gambar</span>
        </button>

        <div className="relative flex-1">
          <Link2 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id={id}
            type="text"
            value={value.startsWith('data:image/') ? '[Gambar Terunggah - Data URL]' : value}
            onChange={(e) => {
              const v = e.target.value;
              if (v !== '[Gambar Terunggah - Data URL]') {
                onChange(v);
              }
            }}
            placeholder="Atau tempel URL gambar (https://...)"
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white pl-8 pr-3 py-2 text-xs"
          />
        </div>
      </div>

      {presets && presets.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            Aset Cepat:
          </span>
          {presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => onChange(preset.url)}
              className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-amber-500/20 text-slate-700 dark:text-slate-300 text-[11px] font-semibold cursor-pointer transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}

      {helperText && (
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{helperText}</p>
      )}
      {uploadError && (
        <p className="text-[11px] text-rose-600 dark:text-rose-400 font-semibold">{uploadError}</p>
      )}
    </div>
  );
};
