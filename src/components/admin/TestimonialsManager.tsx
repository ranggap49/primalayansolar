import React, { useMemo, useState } from 'react';
import {
  Star,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Search,
  CheckCircle2,
  RotateCcw,
  ChevronDown,
  MessageSquareQuote
} from 'lucide-react';
import { AppCmsState, CustomerTestimonial } from '../../types/solar';
import { INITIAL_CMS_STATE } from '../../data/initialData';
import { formatRupiah } from '../../utils/solarCalculations';
import { getCopyEnText, getCopyText } from '../../utils/siteCopyHelper';
import {
  calculateSavingsPercent,
  createNewTestimonial,
  filterTestimonialsList,
  moveTestimonialItem,
  TestimonialSectorFilter
} from '../../utils/testimonialHelper';
import { SeoGeoFieldAssistant } from './SeoGeoFieldAssistant';

interface TestimonialsManagerProps {
  cmsState: AppCmsState;
  onUpdateState: (updater: (prev: AppCmsState) => AppCmsState) => void;
  onNotify: (message: string) => void;
}

export const TestimonialsManager: React.FC<TestimonialsManagerProps> = ({
  cmsState,
  onUpdateState,
  onNotify
}) => {
  const [sectorFilter, setSectorFilter] = useState<TestimonialSectorFilter>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [showSectionCopy, setShowSectionCopy] = useState<boolean>(false);
  const [expandedCardId, setExpandedCardId] = useState<string>(
    cmsState.testimonials[0]?.id || ''
  );

  // Add New Testimonial Form State
  const [newName, setNewName] = useState<string>('');
  const [newRole, setNewRole] = useState<string>('Pemilik / Direktur');
  const [newCompany, setNewCompany] = useState<string>('');
  const [newCity, setNewCity] = useState<string>('Jakarta');
  const [newSector, setNewSector] = useState<CustomerTestimonial['sector']>('Komersial');
  const [newSystemType, setNewSystemType] = useState<CustomerTestimonial['systemType']>('On-Grid');
  const [newCapacityKwp, setNewCapacityKwp] = useState<number>(30);
  const [newBillBefore, setNewBillBefore] = useState<number>(15000000);
  const [newBillAfter, setNewBillAfter] = useState<number>(4500000);
  const [newRating, setNewRating] = useState<number>(5);
  const [newQuoteId, setNewQuoteId] = useState<string>('');
  const [newQuoteEn, setNewQuoteEn] = useState<string>('');
  const [formError, setFormError] = useState<string>('');

  const filteredTestimonials = useMemo(
    () => filterTestimonialsList(cmsState.testimonials, sectorFilter, searchQuery),
    [cmsState.testimonials, sectorFilter, searchQuery]
  );

  const appendKeyword = (currentValue: string, kw: string): string => {
    const trimmed = currentValue.trim();
    if (!trimmed) return kw;
    return trimmed.endsWith('.') || trimmed.endsWith(',')
      ? `${trimmed} ${kw}`
      : `${trimmed} — ${kw}`;
  };

  const updateSiteCopyKey = (key: string, value: string) => {
    onUpdateState((prev) => ({
      ...prev,
      siteCopy: {
        ...(prev.siteCopy || {}),
        [key]: value
      }
    }));
  };

  const updateSiteCopyEnKey = (key: string, value: string) => {
    onUpdateState((prev) => ({
      ...prev,
      siteCopyEn: {
        ...(prev.siteCopyEn || {}),
        [key]: value
      }
    }));
  };

  const updateTestimonial = (
    id: string,
    updater: (item: CustomerTestimonial) => CustomerTestimonial
  ) => {
    onUpdateState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((tItem) => (tItem.id === id ? updater(tItem) : tItem))
    }));
  };

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newCompany.trim() || !newQuoteId.trim()) {
      setFormError('Nama klien, nama perusahaan/hunian, dan isi kutipan testimoni wajib diisi.');
      return;
    }
    setFormError('');

    const created = createNewTestimonial({
      clientName: newName.trim(),
      clientRole: newRole.trim() || 'Pemilik / Manajemen',
      clientRoleEn: newRole.trim() || 'Owner / Management',
      companyOrResidence: newCompany.trim(),
      city: newCity.trim() || 'Jakarta',
      sector: newSector,
      systemType: newSystemType,
      capacityKwp: Math.max(1, Number(newCapacityKwp) || 10),
      billBeforeIdr: Math.max(0, Number(newBillBefore) || 0),
      billAfterIdr: Math.max(0, Number(newBillAfter) || 0),
      rating: Math.min(5, Math.max(1, Number(newRating) || 5)),
      quoteId: newQuoteId.trim(),
      quoteEn: newQuoteEn.trim() || newQuoteId.trim(),
      installedDate: '2026'
    });

    onUpdateState((prev) => ({
      ...prev,
      testimonials: [created, ...prev.testimonials]
    }));

    setExpandedCardId(created.id);
    setNewName('');
    setNewCompany('');
    setNewQuoteId('');
    setNewQuoteEn('');
    setShowAddForm(false);
    onNotify(`Testimoni baru dari "${created.clientName}" berhasil ditambahkan ke website live!`);
  };

  const handleDeleteTestimonial = (item: CustomerTestimonial) => {
    onUpdateState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((tItem) => tItem.id !== item.id)
    }));
    onNotify(`Testimoni dari "${item.clientName}" telah dihapus.`);
  };

  const handleMoveTestimonial = (id: string, direction: -1 | 1) => {
    const idx = cmsState.testimonials.findIndex((tItem) => tItem.id === id);
    if (idx === -1) return;
    onUpdateState((prev) => ({
      ...prev,
      testimonials: moveTestimonialItem(prev.testimonials, idx, direction)
    }));
    onNotify('Urutan tampilan testimoni berhasil diperbarui.');
  };

  const handleResetTestimonials = () => {
    onUpdateState((prev) => ({
      ...prev,
      testimonials: INITIAL_CMS_STATE.testimonials
    }));
    onNotify('Daftar testimoni dikembalikan ke data bawaan.');
  };

  const previewSavingsPct = calculateSavingsPercent(newBillBefore, newBillAfter);
  const previewMonthlySaved = Math.max(0, newBillBefore - newBillAfter);

  return (
    <div className="space-y-6" data-testid="testimonials-manager">
      {/* Top Header & Quick Actions */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
              <MessageSquareQuote className="w-4 h-4" />
              <span>Manajemen Testimoni Pelanggan ({cmsState.testimonials.length} Testimoni)</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
              Edit, Tambah &amp; Kelola Testimoni Penghematan Klien
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Seluruh perubahan testimoni langsung tampil pada bagian <strong>Testimoni Pelanggan</strong> di halaman <strong>Beranda</strong> dan <strong>Tentang Kami</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              data-testid="btn-toggle-add-testimonial"
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>{showAddForm ? 'Tutup Form Tambah' : 'Tambah Testimoni Baru'}</span>
            </button>
            <button
              type="button"
              onClick={handleResetTestimonials}
              className="px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Bawaan</span>
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter sektor testimoni">
            {(['Semua', 'Residensial', 'Komersial', 'Industri'] as const).map((sec) => {
              const count =
                sec === 'Semua'
                  ? cmsState.testimonials.length
                  : cmsState.testimonials.filter((tItem) => tItem.sector === sec).length;
              const active = sectorFilter === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setSectorFilter(sec)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B1528] dark:bg-amber-500 text-amber-400 dark:text-slate-950'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {sec} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              aria-label="Cari testimoni berdasarkan nama, perusahaan, atau kota"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama klien, kota, atau kutipan..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>
      </div>

      {/* Add New Testimonial Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddTestimonial}
          data-testid="add-testimonial-form"
          className="bg-amber-50/60 dark:bg-amber-500/5 rounded-2xl border-2 border-amber-400/70 dark:border-amber-500/40 p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-amber-600" />
              <span>Tambah Testimoni Klien Baru</span>
            </h4>
            <span className="text-xs font-mono-num font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-500/20 px-2.5 py-1 rounded-lg">
              Estimasi Hemat: {previewSavingsPct}% ({formatRupiah(previewMonthlySaved)}/bln)
            </span>
          </div>

          {formError && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-300 dark:border-rose-500/40 text-xs font-bold text-rose-700 dark:text-rose-300"
            >
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div>
              <label htmlFor="new-testi-name" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nama Klien *
              </label>
              <input
                id="new-testi-name"
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Contoh: Bpk. Hendra Kusuma"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="new-testi-role" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Jabatan / Status
              </label>
              <input
                id="new-testi-role"
                type="text"
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                placeholder="Direktur Operasional"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="new-testi-company" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Perusahaan / Hunian *
              </label>
              <input
                id="new-testi-company"
                type="text"
                value={newCompany}
                onChange={(e) => setNewCompany(e.target.value)}
                placeholder="PT. Karya Industri Mandiri"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="new-testi-city" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Kota
              </label>
              <input
                id="new-testi-city"
                type="text"
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                placeholder="Jakarta / Surabaya / Bali"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            <div>
              <label htmlFor="new-testi-sector" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Sektor
              </label>
              <select
                id="new-testi-sector"
                value={newSector}
                onChange={(e) => setNewSector(e.target.value as CustomerTestimonial['sector'])}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
              >
                <option value="Residensial">Residensial</option>
                <option value="Komersial">Komersial</option>
                <option value="Industri">Industri</option>
              </select>
            </div>
            <div>
              <label htmlFor="new-testi-system" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Sistem PLTS
              </label>
              <select
                id="new-testi-system"
                value={newSystemType}
                onChange={(e) => setNewSystemType(e.target.value as CustomerTestimonial['systemType'])}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
              >
                <option value="On-Grid">On-Grid</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Off-Grid">Off-Grid</option>
              </select>
            </div>
            <div>
              <label htmlFor="new-testi-kwp" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Kapasitas (kWp)
              </label>
              <input
                id="new-testi-kwp"
                type="number"
                step="0.5"
                min="1"
                value={newCapacityKwp}
                onChange={(e) => setNewCapacityKwp(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs font-mono-num text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="new-testi-before" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Tagihan Sebelum (Rp)
              </label>
              <input
                id="new-testi-before"
                type="number"
                step="100000"
                min="0"
                value={newBillBefore}
                onChange={(e) => setNewBillBefore(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs font-mono-num text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="new-testi-after" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Tagihan Sesudah (Rp)
              </label>
              <input
                id="new-testi-after"
                type="number"
                step="100000"
                min="0"
                value={newBillAfter}
                onChange={(e) => setNewBillAfter(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs font-mono-num text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="new-testi-rating" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Rating (1–5)
              </label>
              <select
                id="new-testi-rating"
                value={newRating}
                onChange={(e) => setNewRating(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
              >
                <option value={5}>5 Bintang</option>
                <option value={4}>4 Bintang</option>
                <option value={3}>3 Bintang</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label htmlFor="new-testi-quote-id" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Isi Kutipan Testimoni (Bahasa Indonesia) *
              </label>
              <textarea
                id="new-testi-quote-id"
                rows={3}
                value={newQuoteId}
                onChange={(e) => setNewQuoteId(e.target.value)}
                placeholder="Ceritakan pengalaman pemasangan PLTS dan penghematan listrik bulanan klien..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-xs text-slate-900 dark:text-white"
              />
              <SeoGeoFieldAssistant
                text={newQuoteId}
                fieldLabel="Kutipan Testimoni Baru"
                minChars={60}
                maxChars={280}
                onInsertKeyword={(kw) => setNewQuoteId(appendKeyword(newQuoteId, kw))}
              />
            </div>
            <div>
              <label htmlFor="new-testi-quote-en" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Kutipan Testimoni (English — Opsional)
              </label>
              <textarea
                id="new-testi-quote-en"
                rows={3}
                value={newQuoteEn}
                onChange={(e) => setNewQuoteEn(e.target.value)}
                placeholder="Optional English translation (jika kosong akan memakai versi Indonesia)."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              data-testid="btn-submit-new-testimonial"
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Simpan &amp; Tampilkan Testimoni</span>
            </button>
          </div>
        </form>
      )}

      {/* Section Heading & Copy Editor (Beranda & Tentang Kami) */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <button
          type="button"
          aria-expanded={showSectionCopy}
          onClick={() => setShowSectionCopy((prev) => !prev)}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 bg-slate-50/80 dark:bg-slate-950/60 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 transition-colors cursor-pointer text-left"
        >
          <div>
            <span className="text-[11px] font-mono-num font-bold text-amber-700 dark:text-amber-400 uppercase">
              Judul &amp; Teks Pengantar Bagian Testimoni
            </span>
            <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
              Edit Judul, Sub-Judul &amp; Keterangan Rating Bagian Testimoni
            </h4>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
              showSectionCopy ? 'rotate-180' : ''
            }`}
          />
        </button>

        {showSectionCopy && (
          <div className="p-5 sm:p-6 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-2 gap-5">
            {(
              [
                {
                  key: 'home.testi.kicker',
                  label: 'Label Kicker Atas Testimoni',
                  multiline: false,
                  fullWidth: false,
                  minChars: 20,
                  maxChars: 80
                },
                {
                  key: 'home.testi.ratingNote',
                  label: 'Keterangan Kotak Rating (4.98 / 5.0)',
                  multiline: false,
                  fullWidth: false,
                  minChars: 25,
                  maxChars: 90
                },
                {
                  key: 'home.testi.title',
                  label: 'Judul Utama Bagian Testimoni (H2)',
                  multiline: false,
                  fullWidth: true,
                  minChars: 35,
                  maxChars: 110
                },
                {
                  key: 'home.testi.subtitle',
                  label: 'Deskripsi Pengantar Testimoni',
                  multiline: true,
                  fullWidth: true,
                  minChars: 70,
                  maxChars: 260
                }
              ] as const
            ).map((field) => {
              const val = getCopyText(cmsState.siteCopy, field.key);
              const valEn = getCopyEnText(cmsState.siteCopyEn, field.key);
              const inputId = `testi-section-${field.key.replace(/\./g, '-')}`;
              const inputEnId = `testi-section-en-${field.key.replace(/\./g, '-')}`;
              return (
                <div
                  key={field.key}
                  className="p-4 rounded-xl bg-slate-50/70 dark:bg-slate-950/50 border border-slate-200/80 dark:border-slate-800 lg:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-4"
                >
                  <div>
                    <label
                      htmlFor={inputId}
                      className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      <span className="px-1.5 py-0.5 mr-1.5 rounded bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold">
                        ID
                      </span>
                      {field.label}
                    </label>
                    {field.multiline ? (
                      <textarea
                        id={inputId}
                        rows={2}
                        value={val}
                        onChange={(e) => updateSiteCopyKey(field.key, e.target.value)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    ) : (
                      <input
                        id={inputId}
                        type="text"
                        value={val}
                        onChange={(e) => updateSiteCopyKey(field.key, e.target.value)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    )}
                    <SeoGeoFieldAssistant
                      text={val}
                      fieldLabel={field.label}
                      minChars={field.minChars}
                      maxChars={field.maxChars}
                      onInsertKeyword={(kw) =>
                        updateSiteCopyKey(field.key, appendKeyword(val, kw))
                      }
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={inputEnId}
                      className="block text-xs font-bold text-sky-900 dark:text-sky-200 mb-1.5"
                    >
                      <span className="px-1.5 py-0.5 mr-1.5 rounded bg-sky-100 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300 text-[10px] font-extrabold">
                        EN
                      </span>
                      {field.label} (English)
                    </label>
                    {field.multiline ? (
                      <textarea
                        id={inputEnId}
                        rows={2}
                        value={valEn}
                        onChange={(e) => updateSiteCopyEnKey(field.key, e.target.value)}
                        className="w-full rounded-xl border border-sky-300 dark:border-sky-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    ) : (
                      <input
                        id={inputEnId}
                        type="text"
                        value={valEn}
                        onChange={(e) => updateSiteCopyEnKey(field.key, e.target.value)}
                        className="w-full rounded-xl border border-sky-300 dark:border-sky-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Individual Testimonial Cards Editor */}
      {filteredTestimonials.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-2">
          <div className="text-sm font-bold text-slate-800 dark:text-white">
            Belum ada testimoni yang cocok dengan filter ini.
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Ubah filter sektor atau klik tombol &ldquo;Tambah Testimoni Baru&rdquo; di atas.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTestimonials.map((item, visibleIdx) => {
            const actualIdx = cmsState.testimonials.findIndex((tItem) => tItem.id === item.id);
            const isExpanded = expandedCardId === item.id || filteredTestimonials.length <= 2;
            const monthlySaved = Math.max(0, item.billBeforeIdr - item.billAfterIdr);

            return (
              <div
                key={item.id}
                data-testid={`testimonial-editor-card-${item.id}`}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs"
              >
                {/* Card Summary Header */}
                <div className="px-5 py-4 bg-slate-50/80 dark:bg-slate-950/60 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedCardId(isExpanded ? '' : item.id)}
                    className="flex-1 min-w-0 text-left flex items-center gap-3 cursor-pointer"
                  >
                    <span className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-400 font-mono-num text-xs font-extrabold flex items-center justify-center shrink-0">
                      #{visibleIdx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                          {item.clientName || '(Belum diisi)'}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-slate-200/80 dark:bg-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-300">
                          {item.sector} · {item.capacityKwp} kWp
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-500/20 text-[11px] font-mono-num font-bold text-emerald-700 dark:text-emerald-300">
                          Hemat {item.savingsPercent}% ({formatRupiah(monthlySaved)}/bln)
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {item.clientRole} — {item.companyOrResidence} · {item.city}
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      disabled={actualIdx <= 0}
                      aria-label={`Pindah ke atas testimoni ${item.clientName}`}
                      onClick={() => handleMoveTestimonial(item.id, -1)}
                      className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={actualIdx >= cmsState.testimonials.length - 1}
                      aria-label={`Pindah ke bawah testimoni ${item.clientName}`}
                      onClick={() => handleMoveTestimonial(item.id, 1)}
                      className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Hapus testimoni ${item.clientName}`}
                      onClick={() => handleDeleteTestimonial(item)}
                      className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-400 hover:bg-rose-100 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpandedCardId(isExpanded ? '' : item.id)}
                      className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 text-amber-800 dark:text-amber-300 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>{isExpanded ? 'Tutup' : 'Edit'}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Expanded Editor Fields */}
                {isExpanded && (
                  <div className="p-5 sm:p-6 border-t border-slate-100 dark:border-slate-800 space-y-5">
                    {/* Row 1: Client Identity */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <label
                          htmlFor={`testi-name-${item.id}`}
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Nama Klien
                        </label>
                        <input
                          id={`testi-name-${item.id}`}
                          type="text"
                          value={item.clientName}
                          onChange={(e) =>
                            updateTestimonial(item.id, (prev) => ({
                              ...prev,
                              clientName: e.target.value
                            }))
                          }
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs font-bold text-slate-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`testi-role-${item.id}`}
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Jabatan (ID)
                        </label>
                        <input
                          id={`testi-role-${item.id}`}
                          type="text"
                          value={item.clientRole}
                          onChange={(e) =>
                            updateTestimonial(item.id, (prev) => ({
                              ...prev,
                              clientRole: e.target.value
                            }))
                          }
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`testi-company-${item.id}`}
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Perusahaan / Hunian
                        </label>
                        <input
                          id={`testi-company-${item.id}`}
                          type="text"
                          value={item.companyOrResidence}
                          onChange={(e) =>
                            updateTestimonial(item.id, (prev) => ({
                              ...prev,
                              companyOrResidence: e.target.value
                            }))
                          }
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`testi-city-${item.id}`}
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Kota Lokasi
                        </label>
                        <input
                          id={`testi-city-${item.id}`}
                          type="text"
                          value={item.city}
                          onChange={(e) =>
                            updateTestimonial(item.id, (prev) => ({
                              ...prev,
                              city: e.target.value
                            }))
                          }
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>

                    {/* Row 2: System & Bill Savings Metrics */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                      <div>
                        <label
                          htmlFor={`testi-sector-${item.id}`}
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Sektor
                        </label>
                        <select
                          id={`testi-sector-${item.id}`}
                          value={item.sector}
                          onChange={(e) =>
                            updateTestimonial(item.id, (prev) => ({
                              ...prev,
                              sector: e.target.value as CustomerTestimonial['sector']
                            }))
                          }
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
                        >
                          <option value="Residensial">Residensial</option>
                          <option value="Komersial">Komersial</option>
                          <option value="Industri">Industri</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor={`testi-system-${item.id}`}
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Tipe Sistem
                        </label>
                        <select
                          id={`testi-system-${item.id}`}
                          value={item.systemType}
                          onChange={(e) =>
                            updateTestimonial(item.id, (prev) => ({
                              ...prev,
                              systemType: e.target.value as CustomerTestimonial['systemType']
                            }))
                          }
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
                        >
                          <option value="On-Grid">On-Grid</option>
                          <option value="Hybrid">Hybrid</option>
                          <option value="Off-Grid">Off-Grid</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor={`testi-kwp-${item.id}`}
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Kapasitas (kWp)
                        </label>
                        <input
                          id={`testi-kwp-${item.id}`}
                          type="number"
                          step="0.5"
                          value={item.capacityKwp}
                          onChange={(e) =>
                            updateTestimonial(item.id, (prev) => ({
                              ...prev,
                              capacityKwp: Number(e.target.value) || 0
                            }))
                          }
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs font-mono-num text-slate-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`testi-before-${item.id}`}
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Tagihan Sebelum (Rp)
                        </label>
                        <input
                          id={`testi-before-${item.id}`}
                          type="number"
                          step="100000"
                          value={item.billBeforeIdr}
                          onChange={(e) => {
                            const val = Math.max(0, Number(e.target.value) || 0);
                            updateTestimonial(item.id, (prev) => ({
                              ...prev,
                              billBeforeIdr: val,
                              savingsPercent: calculateSavingsPercent(val, prev.billAfterIdr)
                            }));
                          }}
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs font-mono-num text-slate-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`testi-after-${item.id}`}
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Tagihan Sesudah (Rp)
                        </label>
                        <input
                          id={`testi-after-${item.id}`}
                          type="number"
                          step="100000"
                          value={item.billAfterIdr}
                          onChange={(e) => {
                            const val = Math.max(0, Number(e.target.value) || 0);
                            updateTestimonial(item.id, (prev) => ({
                              ...prev,
                              billAfterIdr: val,
                              savingsPercent: calculateSavingsPercent(prev.billBeforeIdr, val)
                            }));
                          }}
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs font-mono-num text-slate-900 dark:text-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`testi-rating-${item.id}`}
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Rating Bintang
                        </label>
                        <div className="flex items-center gap-1 pt-1.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              aria-label={`Set rating ${star} bintang untuk ${item.clientName}`}
                              onClick={() =>
                                updateTestimonial(item.id, (prev) => ({ ...prev, rating: star }))
                              }
                              className="cursor-pointer p-0.5"
                            >
                              <Star
                                className={`w-4 h-4 ${
                                  star <= item.rating
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-slate-300 dark:text-slate-700'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Row 3: Verified Badge & English Role */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label
                          htmlFor={`testi-badge-${item.id}`}
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Label Badge Verifikasi (ID)
                        </label>
                        <input
                          id={`testi-badge-${item.id}`}
                          type="text"
                          value={item.verifiedBadge}
                          onChange={(e) =>
                            updateTestimonial(item.id, (prev) => ({
                              ...prev,
                              verifiedBadge: e.target.value
                            }))
                          }
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`testi-role-en-${item.id}`}
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Jabatan (English)
                        </label>
                        <input
                          id={`testi-role-en-${item.id}`}
                          type="text"
                          value={item.clientRoleEn}
                          onChange={(e) =>
                            updateTestimonial(item.id, (prev) => ({
                              ...prev,
                              clientRoleEn: e.target.value
                            }))
                          }
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`testi-date-${item.id}`}
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Waktu Instalasi
                        </label>
                        <input
                          id={`testi-date-${item.id}`}
                          type="text"
                          value={item.installedDate}
                          onChange={(e) =>
                            updateTestimonial(item.id, (prev) => ({
                              ...prev,
                              installedDate: e.target.value
                            }))
                          }
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>

                    {/* Row 4: Quotes (ID + SEO/GEO & EN) */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor={`testi-quote-id-${item.id}`}
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Kutipan Testimoni (Bahasa Indonesia)
                        </label>
                        <textarea
                          id={`testi-quote-id-${item.id}`}
                          rows={4}
                          value={item.quoteId}
                          onChange={(e) =>
                            updateTestimonial(item.id, (prev) => ({
                              ...prev,
                              quoteId: e.target.value
                            }))
                          }
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-xs leading-relaxed text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                        <SeoGeoFieldAssistant
                          text={item.quoteId}
                          fieldLabel={`Kutipan Testimoni ${item.clientName}`}
                          minChars={60}
                          maxChars={280}
                          onInsertKeyword={(kw) =>
                            updateTestimonial(item.id, (prev) => ({
                              ...prev,
                              quoteId: appendKeyword(prev.quoteId, kw)
                            }))
                          }
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`testi-quote-en-${item.id}`}
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Kutipan Testimoni (English Version)
                        </label>
                        <textarea
                          id={`testi-quote-en-${item.id}`}
                          rows={4}
                          value={item.quoteEn}
                          onChange={(e) =>
                            updateTestimonial(item.id, (prev) => ({
                              ...prev,
                              quoteEn: e.target.value
                            }))
                          }
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-xs leading-relaxed text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
