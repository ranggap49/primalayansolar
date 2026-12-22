import React, { useMemo, useState } from 'react';
import {
  Search,
  ChevronDown,
  RotateCcw,
  FileText,
  Sparkles,
  Image as ImageIcon,
  Layers,
  CheckCircle2,
  Globe,
  Plus,
  Trash2,
  PhoneCall,
  MapPin
} from 'lucide-react';
import { AppCmsState } from '../../types/solar';
import {
  SITE_COPY_FIELDS,
  SITE_COPY_PAGES,
  SiteCopyPageId
} from '../../data/siteCopyCatalog';
import { SITE_COPY_EN_DEFAULTS } from '../../data/siteCopyEnDefaults';
import {
  countModifiedCopyEnFields,
  countModifiedCopyFields,
  getCopyEnText,
  getCopyText,
  groupSiteCopyBySection,
  searchSiteCopyFields
} from '../../utils/siteCopyHelper';
import {
  HERO_SOLAR_VILLA_IMG,
  PROJECT_INDUSTRIAL_IMG,
  PROJECT_COMMERCIAL_IMG,
  HARDWARE_INVERTER_IMG
} from '../../data/initialData';
import { SeoGeoFieldAssistant } from './SeoGeoFieldAssistant';
import { ImageUploadField } from './ImageUploadField';
import {
  DEFAULT_BRAND_PARTNERS,
  applyCentralWhatsAppUpdate,
  createGeoBranchRecord,
  removeGeoBranchRecord,
  updateBranchWhatsApp
} from '../../utils/contactBranchHelper';

interface AllPagesTextEditorProps {
  cmsState: AppCmsState;
  onUpdateState: (updater: (prev: AppCmsState) => AppCmsState) => void;
  onNotify: (message: string) => void;
  onOpenBrandLogos?: () => void;
}

export type CopyEditorLangMode = 'id' | 'en' | 'both';

export const AllPagesTextEditor: React.FC<AllPagesTextEditorProps> = ({
  cmsState,
  onUpdateState,
  onNotify,
  onOpenBrandLogos
}) => {
  const [selectedPage, setSelectedPage] = useState<SiteCopyPageId | 'semua'>('beranda');
  const [editLangMode, setEditLangMode] = useState<CopyEditorLangMode>('id');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    '00. Hero Utama Beranda (Badge, H1, Sub-Judul & Banner)': true,
    '01. Hero — 3 Kartu Solusi & Tombol CTA': true,
    '01. Header & Metrik Tentang Kami': true,
    '01. Header & Metrik Pelayanan Kami': true,
    '01. Header Halaman Kegiatan': true,
    '01. Header & Bioskop Video Resmi': true,
    '01. Header & Pusat Unduhan Brosur': true,
    '01. Header & Info Kantor Pusat': true
  });
  const [showListEditor, setShowListEditor] = useState<boolean>(false);
  const [branchEditorOpen, setBranchEditorOpen] = useState<boolean>(true);
  const [showAddBranchForm, setShowAddBranchForm] = useState<boolean>(false);
  const [newBranchCity, setNewBranchCity] = useState<string>('');
  const [newBranchProvince, setNewBranchProvince] = useState<string>('');
  const [newBranchWa, setNewBranchWa] = useState<string>('');
  const [newBranchAddress, setNewBranchAddress] = useState<string>('');
  const [newBranchPsh, setNewBranchPsh] = useState<string>('4.5');
  const [confirmDeleteBranchId, setConfirmDeleteBranchId] = useState<string | null>(null);

  const imagePresets = [
    { label: 'Hero Villa Surya', url: HERO_SOLAR_VILLA_IMG },
    { label: 'Atap Pabrik Industri', url: PROJECT_INDUSTRIAL_IMG },
    { label: 'Gedung Komersial', url: PROJECT_COMMERCIAL_IMG },
    { label: 'Inverter Hybrid', url: HARDWARE_INVERTER_IMG }
  ];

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

  const effectiveSearchPage: SiteCopyPageId | 'semua' = searchQuery.trim()
    ? 'semua'
    : selectedPage;

  const filteredFields = useMemo(
    () =>
      searchSiteCopyFields(
        SITE_COPY_FIELDS,
        effectiveSearchPage,
        searchQuery,
        cmsState.siteCopy,
        cmsState.siteCopyEn
      ),
    [effectiveSearchPage, searchQuery, cmsState.siteCopy, cmsState.siteCopyEn]
  );

  const sectionGroups = useMemo(
    () => groupSiteCopyBySection(filteredFields),
    [filteredFields]
  );

  const totalModifiedId = useMemo(
    () => countModifiedCopyFields(cmsState.siteCopy),
    [cmsState.siteCopy]
  );

  const totalModifiedEn = useMemo(
    () => countModifiedCopyEnFields(cmsState.siteCopyEn),
    [cmsState.siteCopyEn]
  );

  const totalModified = totalModifiedId + totalModifiedEn;

  const toggleSection = (sectionName: string) => {
    setOpenSections((prev) => ({ ...prev, [sectionName]: !prev[sectionName] }));
  };

  const handleExpandAll = (expand: boolean) => {
    const next: Record<string, boolean> = {};
    next['00. Hero Utama Beranda (Badge, H1, Sub-Judul & Banner)'] = expand;
    for (const grp of sectionGroups) {
      next[grp.section] = expand;
    }
    setOpenSections(next);
  };

  const handleResetPageCopy = () => {
    const targetFields =
      selectedPage === 'semua'
        ? SITE_COPY_FIELDS
        : SITE_COPY_FIELDS.filter((f) => f.page === selectedPage);
    onUpdateState((prev) => {
      const nextCopy = { ...(prev.siteCopy || {}) };
      const nextCopyEn = { ...(prev.siteCopyEn || {}) };
      for (const f of targetFields) {
        if (editLangMode === 'id' || editLangMode === 'both') {
          nextCopy[f.key] = f.defaultValue;
        }
        if (editLangMode === 'en' || editLangMode === 'both') {
          nextCopyEn[f.key] = SITE_COPY_EN_DEFAULTS[f.key] || f.defaultValue;
        }
      }
      if (
        (selectedPage === 'beranda' || selectedPage === 'semua') &&
        (editLangMode === 'en' || editLangMode === 'both')
      ) {
        nextCopyEn['home.core.heroBadge'] = SITE_COPY_EN_DEFAULTS['home.core.heroBadge'];
        nextCopyEn['home.core.heroTitle'] = SITE_COPY_EN_DEFAULTS['home.core.heroTitle'];
        nextCopyEn['home.core.heroSubtitle'] = SITE_COPY_EN_DEFAULTS['home.core.heroSubtitle'];
      }
      return { ...prev, siteCopy: nextCopy, siteCopyEn: nextCopyEn };
    });
    const langLabel =
      editLangMode === 'en'
        ? 'Bahasa Inggris (EN)'
        : editLangMode === 'both'
        ? 'Indonesia & Inggris (ID + EN)'
        : 'Bahasa Indonesia (ID)';
    onNotify(
      selectedPage === 'semua'
        ? `Seluruh teks ${langLabel} dikembalikan ke bawaan.`
        : `Teks ${langLabel} halaman "${SITE_COPY_PAGES.find((p) => p.id === selectedPage)?.shortLabel}" dikembalikan ke bawaan.`
    );
  };

  const activePageMeta = SITE_COPY_PAGES.find((p) => p.id === selectedPage);

  // Page banner mapping for each of the 7 pages
  const getPageBannerConfig = (page: SiteCopyPageId) => {
    switch (page) {
      case 'beranda':
        return {
          label: 'Gambar Utama Hero Beranda',
          value: cmsState.pageContent.heroBackgroundImage,
          onChange: (url: string) =>
            onUpdateState((prev) => ({
              ...prev,
              pageContent: { ...prev.pageContent, heroBackgroundImage: url }
            }))
        };
      case 'tentang-kami':
        return {
          label: 'Gambar Banner Header Tentang Kami',
          value: cmsState.pageContent.aboutHeroImage || PROJECT_COMMERCIAL_IMG,
          onChange: (url: string) =>
            onUpdateState((prev) => ({
              ...prev,
              pageContent: { ...prev.pageContent, aboutHeroImage: url }
            }))
        };
      case 'pelayanan-kami':
        return {
          label: 'Gambar Banner Header Pelayanan Kami',
          value: cmsState.pageContent.servicesHeroImage || HARDWARE_INVERTER_IMG,
          onChange: (url: string) =>
            onUpdateState((prev) => ({
              ...prev,
              pageContent: { ...prev.pageContent, servicesHeroImage: url }
            }))
        };
      case 'kegiatan':
        return {
          label: 'Gambar Banner Header Kegiatan',
          value: cmsState.pageContent.activityHeroImage || PROJECT_INDUSTRIAL_IMG,
          onChange: (url: string) =>
            onUpdateState((prev) => ({
              ...prev,
              pageContent: { ...prev.pageContent, activityHeroImage: url }
            }))
        };
      case 'video':
        return {
          label: 'Gambar Banner Header Video',
          value: cmsState.pageContent.videoHeroImage || HERO_SOLAR_VILLA_IMG,
          onChange: (url: string) =>
            onUpdateState((prev) => ({
              ...prev,
              pageContent: { ...prev.pageContent, videoHeroImage: url }
            }))
        };
      case 'brosur':
        return {
          label: 'Gambar Banner Header Brosur',
          value: cmsState.pageContent.brochureHeroImage || PROJECT_COMMERCIAL_IMG,
          onChange: (url: string) =>
            onUpdateState((prev) => ({
              ...prev,
              pageContent: { ...prev.pageContent, brochureHeroImage: url }
            }))
        };
      case 'kontak-kami':
        return {
          label: 'Gambar Banner Header Kontak Kami',
          value: cmsState.pageContent.contactHeroImage || HERO_SOLAR_VILLA_IMG,
          onChange: (url: string) =>
            onUpdateState((prev) => ({
              ...prev,
              pageContent: { ...prev.pageContent, contactHeroImage: url }
            }))
        };
    }
  };

  return (
    <div className="space-y-5" data-testid="all-pages-text-editor">
      {/* Page Selector & Global Text Search Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400">
              <Layers className="w-3.5 h-3.5" />
              <span>EDITOR LENGKAP 7 HALAMAN WEBSITE ({SITE_COPY_FIELDS.length + 5} BLOK TEKS + ITEM DINAMIS)</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              Pilih halaman di bawah atau cari kalimat apa pun di website untuk langsung mengedit wording beserta analisis SEO &amp; GEO-nya.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {totalModified > 0 && (
              <span className="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs font-bold inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {totalModifiedId} ID · {totalModifiedEn} EN diubah
              </span>
            )}
            <button
              type="button"
              onClick={() => handleExpandAll(true)}
              className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer"
            >
              Buka Semua Bagian
            </button>
            <button
              type="button"
              onClick={() => handleExpandAll(false)}
              className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer"
            >
              Ringkas
            </button>
            <button
              type="button"
              onClick={handleResetPageCopy}
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Halaman Ini</span>
            </button>
          </div>
        </div>

        {/* Bilingual Language Selector Bar (ID / EN / Side-by-Side) */}
        <div
          data-testid="copy-editor-lang-switcher"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-sky-50/80 dark:bg-sky-950/30 border border-sky-200/80 dark:border-sky-800/60"
        >
          <div className="flex items-center gap-2 text-xs">
            <Globe className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" />
            <div>
              <strong className="text-slate-900 dark:text-white">
                Bahasa Teks yang Diedit (Multi-Bahasa ID / EN):
              </strong>{' '}
              <span className="text-slate-600 dark:text-slate-300">
                Pilih Indonesia, Inggris, atau tampilkan berdampingan agar mudah menerjemahkan manual.
              </span>
            </div>
          </div>

          <div
            className="inline-flex items-center gap-1 bg-white dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-700 shrink-0"
            role="group"
            aria-label="Mode Bahasa Editor Konten"
          >
            {(
              [
                { id: 'id', label: 'Indonesia (ID)' },
                { id: 'en', label: 'English (EN)' },
                { id: 'both', label: 'ID + EN Berdampingan' }
              ] as const
            ).map((opt) => {
              const active = editLangMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  data-testid={`copy-lang-mode-${opt.id}`}
                  onClick={() => setEditLangMode(opt.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? opt.id === 'en'
                        ? 'bg-sky-600 text-white shadow-xs'
                        : opt.id === 'both'
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-[#0B1528] dark:bg-amber-500 text-amber-400 dark:text-slate-950 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 7 Page Pills + All Pages Search Pill */}
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Pilih Halaman Website untuk Diedit"
        >
          {SITE_COPY_PAGES.map((pg) => {
            const isActive = selectedPage === pg.id;
            const modCount = countModifiedCopyFields(cmsState.siteCopy, pg.id);
            const fieldCount =
              SITE_COPY_FIELDS.filter((f) => f.page === pg.id).length +
              (pg.id === 'beranda' ? 4 : pg.id === 'tentang-kami' ? 1 : 0);
            return (
              <button
                key={pg.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`page-copy-tab-${pg.id}`}
                onClick={() => {
                  setSelectedPage(pg.id);
                  setShowListEditor(false);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-amber-400'
                }`}
              >
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span>{pg.shortLabel}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono-num ${
                    isActive
                      ? 'bg-slate-950/15 text-slate-950'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {fieldCount}
                </span>
                {modCount > 0 && (
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isActive ? 'bg-slate-950' : 'bg-emerald-500'
                    }`}
                    title={`${modCount} teks disesuaikan`}
                  />
                )}
              </button>
            );
          })}

          <button
            type="button"
            role="tab"
            aria-selected={selectedPage === 'semua'}
            data-testid="page-copy-tab-semua"
            onClick={() => setSelectedPage('semua')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer border ${
              selectedPage === 'semua'
                ? 'bg-[#0B1528] dark:bg-emerald-500 text-amber-400 dark:text-slate-950 border-[#0B1528] dark:border-emerald-500 shadow-xs'
                : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-amber-400'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Semua 7 Halaman</span>
          </button>
        </div>

        {/* Search Input Across All Website Copy */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="site-copy-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari teks apa pun di website (misal: '5 Tahap Instalasi', 'Save Our Earth', 'Pilar', 'Head Office', 'ROI')..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
            >
              Hapus
            </button>
          )}
        </div>

        {searchQuery.trim() ? (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs bg-emerald-50/80 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 rounded-xl px-4 py-2.5">
            <div>
              <strong className="text-emerald-800 dark:text-emerald-300">
                Pencarian Global Seluruh 7 Halaman:
              </strong>{' '}
              <span className="text-slate-700 dark:text-slate-200">
                ditemukan <strong>{filteredFields.length}</strong> kolom teks untuk kata kunci &ldquo;{searchQuery.trim()}&rdquo;.
              </span>
            </div>
          </div>
        ) : (
          activePageMeta && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/25 rounded-xl px-4 py-2.5">
              <div>
                <strong className="text-slate-900 dark:text-white">{activePageMeta.label}</strong>{' '}
                <span className="font-mono-num text-amber-700 dark:text-amber-400">
                  ({activePageMeta.routePath})
                </span>
                <span className="text-slate-600 dark:text-slate-300"> — {activePageMeta.description}</span>
              </div>
            </div>
          )
        )}
      </div>

      {/* Special Top Section for Beranda Core Hero (keeps #edit-hero-badge, #edit-hero-title, #edit-hero-subtitle + Banner) */}
      {(selectedPage === 'beranda' || selectedPage === 'semua') &&
        (!searchQuery ||
          'hero badge headline judul utama sub-judul deskripsi beranda'.includes(
            searchQuery.toLowerCase()
          ) ||
          cmsState.siteSettings.heroTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          cmsState.siteSettings.heroSubtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          cmsState.pageContent.heroBadgeText.toLowerCase().includes(searchQuery.toLowerCase())) && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <button
              type="button"
              aria-expanded={openSections['00. Hero Utama Beranda (Badge, H1, Sub-Judul & Banner)'] ?? true}
              onClick={() => toggleSection('00. Hero Utama Beranda (Badge, H1, Sub-Judul & Banner)')}
              className="w-full px-5 py-4 flex items-center justify-between gap-3 bg-slate-50/80 dark:bg-slate-950/60 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 transition-colors cursor-pointer text-left"
            >
              <div>
                <span className="text-[11px] font-mono-num font-bold text-amber-700 dark:text-amber-400 uppercase">
                  Beranda · Utama
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                  00. Hero Utama Beranda (Badge, Judul H1, Sub-Judul &amp; Gambar Utama)
                </h3>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 transition-transform ${
                  openSections['00. Hero Utama Beranda (Badge, H1, Sub-Judul & Banner)'] ?? true
                    ? 'rotate-180'
                    : ''
                }`}
              />
            </button>

            {(openSections['00. Hero Utama Beranda (Badge, H1, Sub-Judul & Banner)'] ?? true) && (
              <div className="p-5 sm:p-6 grid grid-cols-1 xl:grid-cols-12 gap-6 border-t border-slate-100 dark:border-slate-800">
                <div className="xl:col-span-7 space-y-5">
                  {/* ID Core Hero Inputs */}
                  {editLangMode !== 'en' && (
                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="edit-hero-badge"
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Badge Identitas di Atas Hero (Kicker — ID)
                        </label>
                        <input
                          id="edit-hero-badge"
                          type="text"
                          value={cmsState.pageContent.heroBadgeText}
                          onChange={(e) =>
                            onUpdateState((prev) => ({
                              ...prev,
                              pageContent: { ...prev.pageContent, heroBadgeText: e.target.value }
                            }))
                          }
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                        />
                        <SeoGeoFieldAssistant
                          text={cmsState.pageContent.heroBadgeText}
                          fieldLabel="Badge Hero"
                          minChars={30}
                          maxChars={140}
                          onInsertKeyword={(kw) =>
                            onUpdateState((prev) => ({
                              ...prev,
                              pageContent: {
                                ...prev.pageContent,
                                heroBadgeText: appendKeyword(prev.pageContent.heroBadgeText, kw)
                              }
                            }))
                          }
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="edit-hero-title"
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Headline Utama Hero (H1 Beranda — ID)
                        </label>
                        <input
                          id="edit-hero-title"
                          type="text"
                          value={cmsState.siteSettings.heroTitle}
                          onChange={(e) =>
                            onUpdateState((prev) => ({
                              ...prev,
                              siteSettings: { ...prev.siteSettings, heroTitle: e.target.value }
                            }))
                          }
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                        />
                        <SeoGeoFieldAssistant
                          text={cmsState.siteSettings.heroTitle}
                          fieldLabel="Headline H1 Hero"
                          minChars={35}
                          maxChars={110}
                          defaultExpanded
                          onInsertKeyword={(kw) =>
                            onUpdateState((prev) => ({
                              ...prev,
                              siteSettings: {
                                ...prev.siteSettings,
                                heroTitle: appendKeyword(prev.siteSettings.heroTitle, kw)
                              }
                            }))
                          }
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="edit-hero-subtitle"
                          className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                        >
                          Sub-Judul &amp; Deskripsi Hero Beranda (ID)
                        </label>
                        <textarea
                          id="edit-hero-subtitle"
                          rows={4}
                          value={cmsState.siteSettings.heroSubtitle}
                          onChange={(e) =>
                            onUpdateState((prev) => ({
                              ...prev,
                              siteSettings: { ...prev.siteSettings, heroSubtitle: e.target.value }
                            }))
                          }
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                        />
                        <SeoGeoFieldAssistant
                          text={cmsState.siteSettings.heroSubtitle}
                          fieldLabel="Sub-Judul Hero"
                          minChars={80}
                          maxChars={360}
                          onInsertKeyword={(kw) =>
                            onUpdateState((prev) => ({
                              ...prev,
                              siteSettings: {
                                ...prev.siteSettings,
                                heroSubtitle: appendKeyword(prev.siteSettings.heroSubtitle, kw)
                              }
                            }))
                          }
                        />
                      </div>
                    </div>
                  )}

                  {/* EN Core Hero Inputs */}
                  {editLangMode !== 'id' && (
                    <div
                      className={`space-y-4 ${
                        editLangMode === 'both'
                          ? 'pt-5 border-t border-sky-200 dark:border-sky-800/60'
                          : ''
                      }`}
                    >
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-100 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300 text-[11px] font-extrabold uppercase">
                        <Globe className="w-3.5 h-3.5" />
                        <span>English Version (EN) — Main Hero</span>
                      </div>

                      <div>
                        <label
                          htmlFor="edit-hero-badge-en"
                          className="block text-xs font-bold text-sky-900 dark:text-sky-200 mb-1"
                        >
                          Hero Top Identity Badge (Kicker — EN)
                        </label>
                        <input
                          id="edit-hero-badge-en"
                          type="text"
                          value={getCopyEnText(cmsState.siteCopyEn, 'home.core.heroBadge')}
                          onChange={(e) => updateSiteCopyEnKey('home.core.heroBadge', e.target.value)}
                          className="w-full rounded-xl border border-sky-300 dark:border-sky-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="edit-hero-title-en"
                          className="block text-xs font-bold text-sky-900 dark:text-sky-200 mb-1"
                        >
                          Main Hero Headline (H1 Home — EN)
                        </label>
                        <input
                          id="edit-hero-title-en"
                          type="text"
                          value={getCopyEnText(cmsState.siteCopyEn, 'home.core.heroTitle')}
                          onChange={(e) => updateSiteCopyEnKey('home.core.heroTitle', e.target.value)}
                          className="w-full rounded-xl border border-sky-300 dark:border-sky-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                        <SeoGeoFieldAssistant
                          text={getCopyEnText(cmsState.siteCopyEn, 'home.core.heroTitle')}
                          fieldLabel="Hero H1 (EN)"
                          minChars={35}
                          maxChars={110}
                          onInsertKeyword={(kw) =>
                            updateSiteCopyEnKey(
                              'home.core.heroTitle',
                              appendKeyword(
                                getCopyEnText(cmsState.siteCopyEn, 'home.core.heroTitle'),
                                kw
                              )
                            )
                          }
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="edit-hero-subtitle-en"
                          className="block text-xs font-bold text-sky-900 dark:text-sky-200 mb-1"
                        >
                          Hero Subtitle &amp; Description (EN)
                        </label>
                        <textarea
                          id="edit-hero-subtitle-en"
                          rows={4}
                          value={getCopyEnText(cmsState.siteCopyEn, 'home.core.heroSubtitle')}
                          onChange={(e) =>
                            updateSiteCopyEnKey('home.core.heroSubtitle', e.target.value)
                          }
                          className="w-full rounded-xl border border-sky-300 dark:border-sky-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                        <SeoGeoFieldAssistant
                          text={getCopyEnText(cmsState.siteCopyEn, 'home.core.heroSubtitle')}
                          fieldLabel="Hero Subtitle (EN)"
                          minChars={80}
                          maxChars={360}
                          onInsertKeyword={(kw) =>
                            updateSiteCopyEnKey(
                              'home.core.heroSubtitle',
                              appendKeyword(
                                getCopyEnText(cmsState.siteCopyEn, 'home.core.heroSubtitle'),
                                kw
                              )
                            )
                          }
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="xl:col-span-5">
                  <ImageUploadField
                    id="img-hero-bg"
                    label="Gambar Utama Hero Section (Beranda)"
                    value={cmsState.pageContent.heroBackgroundImage}
                    onChange={(url) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        pageContent: { ...prev.pageContent, heroBackgroundImage: url }
                      }))
                    }
                    helperText="Tampil langsung di belakang animasi sinar matahari pada halaman Beranda (desktop & mobile)."
                    presets={imagePresets}
                    previewClassName="h-52 w-full object-cover"
                  />

                  {onOpenBrandLogos && (
                    <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                          Logo Brand Portofolio ({(cmsState.brandPartners || DEFAULT_BRAND_PARTNERS).length} Mitra)
                        </span>
                        <button
                          type="button"
                          onClick={onOpenBrandLogos}
                          className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-bold cursor-pointer"
                        >
                          Edit / Unggah Logo Brand →
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Ganti gambar logo Canon, Lenovo, ASUS, MSI, atau mitra panel surya di tab Logo Header &amp; Brand Portofolio.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

      {/* Special Banner Image & About History Field for Selected Sub-Pages */}
      {selectedPage !== 'semua' && selectedPage !== 'beranda' && !searchQuery && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className={selectedPage === 'tentang-kami' ? 'lg:col-span-7 space-y-3' : 'lg:col-span-12'}>
            {selectedPage === 'tentang-kami' ? (
              <div>
                <label
                  htmlFor="edit-about-history"
                  className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
                >
                  Sub-Judul / Ringkasan Sejarah Header Halaman Tentang Kami
                </label>
                <textarea
                  id="edit-about-history"
                  rows={4}
                  value={cmsState.siteSettings.aboutHistory}
                  onChange={(e) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      siteSettings: { ...prev.siteSettings, aboutHistory: e.target.value }
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                />
                <SeoGeoFieldAssistant
                  text={cmsState.siteSettings.aboutHistory}
                  fieldLabel="Ringkasan Tentang Kami"
                  minChars={80}
                  maxChars={360}
                  onInsertKeyword={(kw) =>
                    onUpdateState((prev) => ({
                      ...prev,
                      siteSettings: {
                        ...prev.siteSettings,
                        aboutHistory: appendKeyword(prev.siteSettings.aboutHistory, kw)
                      }
                    }))
                  }
                />
              </div>
            ) : (
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                <ImageIcon className="w-4 h-4 text-amber-500" />
                <span>Gambar Banner Header {activePageMeta?.label}</span>
              </div>
            )}
            {selectedPage !== 'tentang-kami' && (
              <ImageUploadField
                id={`img-banner-${selectedPage}`}
                label={getPageBannerConfig(selectedPage).label}
                value={getPageBannerConfig(selectedPage).value}
                onChange={getPageBannerConfig(selectedPage).onChange}
                presets={imagePresets}
                previewClassName="h-44 w-full object-cover"
              />
            )}
          </div>

          {selectedPage === 'tentang-kami' && (
            <div className="lg:col-span-5">
              <ImageUploadField
                id="img-about-hero"
                label={getPageBannerConfig('tentang-kami').label}
                value={getPageBannerConfig('tentang-kami').value}
                onChange={getPageBannerConfig('tentang-kami').onChange}
                presets={imagePresets}
                previewClassName="h-44 w-full object-cover"
              />
            </div>
          )}
        </div>
      )}

      {/* KONTAK KAMI: Head Office WhatsApp & Contact Details Direct Editor */}
      {selectedPage === 'kontak-kami' && !searchQuery && (
        <div
          className="bg-white dark:bg-slate-900 rounded-2xl border border-emerald-200 dark:border-emerald-800/60 p-5 sm:p-6 space-y-4"
          data-testid="contact-hq-editor-card"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Kontak Kantor Pusat &amp; Nomor WhatsApp Resmi</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                Mengubah Nomor WhatsApp Pusat di sini otomatis memperbarui Hero Beranda, Halaman Kontak Kami (termasuk tombol Chat WA), Cabang Kantor Pusat, dan Footer Website.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="contact-hq-whatsapp"
                className="block text-xs font-bold text-emerald-800 dark:text-emerald-300 mb-1"
              >
                Nomor WhatsApp Pusat Resmi *
              </label>
              <input
                id="contact-hq-whatsapp"
                type="text"
                value={cmsState.siteSettings.whatsapp}
                onChange={(e) =>
                  onUpdateState((prev) => applyCentralWhatsAppUpdate(prev, e.target.value))
                }
                className="w-full rounded-xl border border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm font-mono-num font-bold"
              />
            </div>

            <div>
              <label
                htmlFor="contact-hq-phone"
                className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
              >
                Telepon Hotline Kantor Pusat
              </label>
              <input
                id="contact-hq-phone"
                type="text"
                value={cmsState.siteSettings.phone}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    siteSettings: { ...prev.siteSettings, phone: e.target.value }
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm font-mono-num"
              />
            </div>

            <div>
              <label
                htmlFor="contact-hq-email"
                className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
              >
                Email Korporat Resmi
              </label>
              <input
                id="contact-hq-email"
                type="email"
                value={cmsState.siteSettings.email}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    siteSettings: { ...prev.siteSettings, email: e.target.value }
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-hq-address"
                className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
              >
                Alamat Lengkap Kantor Pusat
              </label>
              <input
                id="contact-hq-address"
                type="text"
                value={cmsState.siteSettings.address}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    siteSettings: { ...prev.siteSettings, address: e.target.value }
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-xs"
              />
            </div>
            <div>
              <label
                htmlFor="contact-hq-hours"
                className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1"
              >
                Jam Operasional Kantor Pusat
              </label>
              <input
                id="contact-hq-hours"
                type="text"
                value={cmsState.siteSettings.operatingHours}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    siteSettings: { ...prev.siteSettings, operatingHours: e.target.value }
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-xs"
              />
            </div>
          </div>
        </div>
      )}

      {/* Section Accordions for Every Text Field of the Selected Page (or Search Results) */}
      {sectionGroups.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-2">
          <div className="text-sm font-bold text-slate-800 dark:text-white">
            Tidak ada teks yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Coba kata kunci lain atau pilih tab &ldquo;Semua 7 Halaman&rdquo; untuk mencari ke seluruh website.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {sectionGroups.map((group) => {
            const isOpen = Boolean(searchQuery.trim()) || Boolean(openSections[group.section]);
            const pageLabel =
              SITE_COPY_PAGES.find((p) => p.id === group.fields[0]?.page)?.shortLabel || '';
            const modifiedInSection = group.fields.filter((f) => {
              const cur = cmsState.siteCopy?.[f.key];
              return typeof cur === 'string' && cur.trim() !== f.defaultValue.trim();
            }).length;

            return (
              <div
                key={`${group.fields[0]?.page}-${group.section}`}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleSection(group.section)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 bg-slate-50/80 dark:bg-slate-950/60 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 transition-colors cursor-pointer text-left"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-mono-num font-bold text-amber-700 dark:text-amber-400 uppercase">
                        {pageLabel}
                      </span>
                      <span className="text-[11px] text-slate-400">•</span>
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {group.fields.length} kolom teks
                      </span>
                      {modifiedInSection > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                          {modifiedInSection} diubah
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                      {group.section}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="p-5 sm:p-6 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {group.fields.map((field) => {
                      const currentVal = getCopyText(cmsState.siteCopy, field.key);
                      const isCustomizedId = currentVal.trim() !== field.defaultValue.trim();
                      const defaultEn = SITE_COPY_EN_DEFAULTS[field.key] ?? field.defaultValue;
                      const currentValEn = getCopyEnText(cmsState.siteCopyEn, field.key);
                      const isCustomizedEn = currentValEn.trim() !== defaultEn.trim();
                      const isCustomized =
                        editLangMode === 'en'
                          ? isCustomizedEn
                          : editLangMode === 'both'
                          ? isCustomizedId || isCustomizedEn
                          : isCustomizedId;
                      const inputId = `sitecopy-${field.key.replace(/\./g, '-')}`;
                      const inputEnId = `sitecopy-en-${field.key.replace(/\./g, '-')}`;
                      const spanFull = field.multiline || editLangMode === 'both';

                      return (
                        <div
                          key={field.key}
                          className={`p-4 rounded-xl border transition-colors ${
                            isCustomized
                              ? 'bg-emerald-50/30 dark:bg-emerald-500/5 border-emerald-300/70 dark:border-emerald-500/30'
                              : 'bg-slate-50/50 dark:bg-slate-950/40 border-slate-200/80 dark:border-slate-800'
                          } ${spanFull ? 'lg:col-span-2' : ''}`}
                        >
                          <div
                            className={
                              editLangMode === 'both'
                                ? 'grid grid-cols-1 lg:grid-cols-2 gap-4'
                                : ''
                            }
                          >
                            {/* INDONESIAN INPUT */}
                            {editLangMode !== 'en' && (
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-1.5">
                                  <label
                                    htmlFor={inputId}
                                    className="text-xs font-bold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5"
                                  >
                                    {editLangMode === 'both' && (
                                      <span className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold">
                                        ID
                                      </span>
                                    )}
                                    <span>{field.label}</span>
                                  </label>
                                  {isCustomizedId && (
                                    <button
                                      type="button"
                                      onClick={() => updateSiteCopyKey(field.key, field.defaultValue)}
                                      className="text-[11px] font-bold text-amber-700 dark:text-amber-400 hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
                                    >
                                      <RotateCcw className="w-3 h-3" />
                                      <span>Reset ID</span>
                                    </button>
                                  )}
                                </div>

                                {field.multiline ? (
                                  <textarea
                                    id={inputId}
                                    rows={3}
                                    value={currentVal}
                                    onChange={(e) => updateSiteCopyKey(field.key, e.target.value)}
                                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                                  />
                                ) : (
                                  <input
                                    id={inputId}
                                    type="text"
                                    value={currentVal}
                                    onChange={(e) => updateSiteCopyKey(field.key, e.target.value)}
                                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                                  />
                                )}

                                <SeoGeoFieldAssistant
                                  text={currentVal}
                                  fieldLabel={field.label}
                                  minChars={field.minChars}
                                  maxChars={field.maxChars}
                                  onInsertKeyword={(kw) =>
                                    updateSiteCopyKey(field.key, appendKeyword(currentVal, kw))
                                  }
                                />
                              </div>
                            )}

                            {/* ENGLISH INPUT */}
                            {editLangMode !== 'id' && (
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-1.5">
                                  <label
                                    htmlFor={inputEnId}
                                    className="text-xs font-bold text-sky-900 dark:text-sky-200 inline-flex items-center gap-1.5"
                                  >
                                    <span className="px-1.5 py-0.5 rounded bg-sky-100 dark:bg-sky-500/20 text-sky-800 dark:text-sky-300 text-[10px] font-extrabold">
                                      EN
                                    </span>
                                    <span>{field.label}</span>
                                  </label>
                                  {isCustomizedEn && (
                                    <button
                                      type="button"
                                      onClick={() => updateSiteCopyEnKey(field.key, defaultEn)}
                                      className="text-[11px] font-bold text-sky-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
                                    >
                                      <RotateCcw className="w-3 h-3" />
                                      <span>Reset EN</span>
                                    </button>
                                  )}
                                </div>

                                {field.multiline ? (
                                  <textarea
                                    id={inputEnId}
                                    rows={3}
                                    value={currentValEn}
                                    onChange={(e) => updateSiteCopyEnKey(field.key, e.target.value)}
                                    className="w-full rounded-xl border border-sky-300/90 dark:border-sky-700/80 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                                  />
                                ) : (
                                  <input
                                    id={inputEnId}
                                    type="text"
                                    value={currentValEn}
                                    onChange={(e) => updateSiteCopyEnKey(field.key, e.target.value)}
                                    className="w-full rounded-xl border border-sky-300/90 dark:border-sky-700/80 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                                  />
                                )}

                                <SeoGeoFieldAssistant
                                  text={currentValEn}
                                  fieldLabel={`${field.label} (EN)`}
                                  minChars={field.minChars}
                                  maxChars={field.maxChars}
                                  onInsertKeyword={(kw) =>
                                    updateSiteCopyEnKey(
                                      field.key,
                                      appendKeyword(currentValEn, kw)
                                    )
                                  }
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Dynamic List Item Editor for Each Page (Testimonials, Services, Activities, Videos, Brochures, Branches) */}
      {selectedPage !== 'semua' && selectedPage !== 'tentang-kami' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <button
            type="button"
            aria-expanded={selectedPage === 'kontak-kami' ? branchEditorOpen : showListEditor}
            onClick={() =>
              selectedPage === 'kontak-kami'
                ? setBranchEditorOpen((prev) => !prev)
                : setShowListEditor((prev) => !prev)
            }
            className="w-full px-5 py-4 flex items-center justify-between gap-3 bg-amber-50/70 dark:bg-amber-500/10 hover:bg-amber-100/70 dark:hover:bg-amber-500/15 transition-colors cursor-pointer text-left"
          >
            <div>
              <span className="text-[11px] font-mono-num font-bold text-amber-700 dark:text-amber-400 uppercase">
                Editor Item Kartu &amp; Data Halaman {activePageMeta?.shortLabel}
              </span>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                {selectedPage === 'beranda' &&
                  `Edit Daftar Testimoni Pelanggan (${cmsState.testimonials.length} Testimoni)`}
                {selectedPage === 'pelayanan-kami' &&
                  `Edit Katalog Sistem & Paket Layanan PLTS (${cmsState.services.length} Sistem)`}
                {selectedPage === 'kegiatan' &&
                  `Edit Item Galeri Dokumentasi Kegiatan (${cmsState.activities.length} Kegiatan)`}
                {selectedPage === 'video' &&
                  `Edit Daftar Video YouTube Resmi (${cmsState.videos.length} Video)`}
                {selectedPage === 'brosur' &&
                  `Edit Daftar Brosur & Proposal Unduhan (${cmsState.brochures.length} Dokumen)`}
                {selectedPage === 'kontak-kami' &&
                  `Kelola Lokasi Cabang (Tambah & Hapus Cabang) — ${cmsState.geoBranches.length} Cabang Aktif`}
              </h3>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 transition-transform ${
                (selectedPage === 'kontak-kami' ? branchEditorOpen : showListEditor) ? 'rotate-180' : ''
              }`}
            />
          </button>

          {(selectedPage === 'kontak-kami' ? branchEditorOpen : showListEditor) && (
            <div className="p-5 sm:p-6 border-t border-slate-200 dark:border-slate-800 space-y-5">
              {/* BERANDA: Testimonials Editor */}
              {selectedPage === 'beranda' &&
                cmsState.testimonials.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3"
                  >
                    <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                      Testimoni #{idx + 1} · {item.sector} ({item.capacityKwp} kWp)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        aria-label={`Nama klien testimoni ${idx + 1}`}
                        value={item.clientName}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.map((tItem) =>
                              tItem.id === item.id ? { ...tItem, clientName: e.target.value } : tItem
                            )
                          }))
                        }
                        className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-900 dark:text-white"
                      />
                      <input
                        type="text"
                        aria-label={`Jabatan klien testimoni ${idx + 1}`}
                        value={item.clientRole}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.map((tItem) =>
                              tItem.id === item.id ? { ...tItem, clientRole: e.target.value } : tItem
                            )
                          }))
                        }
                        className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white"
                      />
                      <input
                        type="text"
                        aria-label={`Perusahaan atau hunian testimoni ${idx + 1}`}
                        value={item.companyOrResidence}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.map((tItem) =>
                              tItem.id === item.id
                                ? { ...tItem, companyOrResidence: e.target.value }
                                : tItem
                            )
                          }))
                        }
                        className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white"
                      />
                    </div>
                    <textarea
                      rows={2}
                      aria-label={`Kutipan testimoni ${idx + 1}`}
                      value={item.quoteId}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          testimonials: prev.testimonials.map((tItem) =>
                            tItem.id === item.id ? { ...tItem, quoteId: e.target.value } : tItem
                          )
                        }))
                      }
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
                    />
                    <SeoGeoFieldAssistant
                      text={item.quoteId}
                      fieldLabel={`Testimoni ${item.clientName}`}
                      minChars={50}
                      maxChars={260}
                      onInsertKeyword={(kw) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          testimonials: prev.testimonials.map((tItem) =>
                            tItem.id === item.id
                              ? { ...tItem, quoteId: appendKeyword(tItem.quoteId, kw) }
                              : tItem
                          )
                        }))
                      }
                    />
                  </div>
                ))}

              {/* PELAYANAN KAMI: Services Editor */}
              {selectedPage === 'pelayanan-kami' &&
                cmsState.services.map((srv, idx) => (
                  <div
                    key={srv.id}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3"
                  >
                    <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                      Sistem Layanan #{idx + 1} · {srv.slug.toUpperCase()}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        aria-label={`Judul layanan ${idx + 1}`}
                        value={srv.title}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            services: prev.services.map((s) =>
                              s.id === srv.id ? { ...s, title: e.target.value } : s
                            )
                          }))
                        }
                        className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-900 dark:text-white"
                      />
                      <input
                        type="text"
                        aria-label={`Badge efisiensi layanan ${idx + 1}`}
                        value={srv.efficiencyBadge}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            services: prev.services.map((s) =>
                              s.id === srv.id ? { ...s, efficiencyBadge: e.target.value } : s
                            )
                          }))
                        }
                        className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white"
                      />
                    </div>
                    <textarea
                      rows={2}
                      aria-label={`Deskripsi layanan ${idx + 1}`}
                      value={srv.description}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          services: prev.services.map((s) =>
                            s.id === srv.id ? { ...s, description: e.target.value } : s
                          )
                        }))
                      }
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
                    />
                    <input
                      type="text"
                      aria-label={`Cocok untuk layanan ${idx + 1}`}
                      value={srv.idealFor}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          services: prev.services.map((s) =>
                            s.id === srv.id ? { ...s, idealFor: e.target.value } : s
                          )
                        }))
                      }
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white"
                    />
                    <SeoGeoFieldAssistant
                      text={srv.description}
                      fieldLabel={srv.title}
                      minChars={60}
                      maxChars={320}
                      onInsertKeyword={(kw) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          services: prev.services.map((s) =>
                            s.id === srv.id
                              ? { ...s, description: appendKeyword(s.description, kw) }
                              : s
                          )
                        }))
                      }
                    />
                  </div>
                ))}

              {/* KEGIATAN: Activities Editor */}
              {selectedPage === 'kegiatan' &&
                cmsState.activities.map((act, idx) => (
                  <div
                    key={act.id}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3"
                  >
                    <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                      Dokumentasi #{idx + 1} · {act.category}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        aria-label={`Judul kegiatan ${idx + 1}`}
                        value={act.title}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            activities: prev.activities.map((a) =>
                              a.id === act.id ? { ...a, title: e.target.value } : a
                            )
                          }))
                        }
                        className="sm:col-span-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-900 dark:text-white"
                      />
                      <input
                        type="text"
                        aria-label={`Lokasi kegiatan ${idx + 1}`}
                        value={act.location}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            activities: prev.activities.map((a) =>
                              a.id === act.id ? { ...a, location: e.target.value } : a
                            )
                          }))
                        }
                        className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white"
                      />
                    </div>
                    <textarea
                      rows={2}
                      aria-label={`Deskripsi kegiatan ${idx + 1}`}
                      value={act.description}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          activities: prev.activities.map((a) =>
                            a.id === act.id ? { ...a, description: e.target.value } : a
                          )
                        }))
                      }
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
                    />
                    <SeoGeoFieldAssistant
                      text={act.description}
                      fieldLabel={act.title}
                      minChars={50}
                      maxChars={260}
                      onInsertKeyword={(kw) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          activities: prev.activities.map((a) =>
                            a.id === act.id
                              ? { ...a, description: appendKeyword(a.description, kw) }
                              : a
                          )
                        }))
                      }
                    />
                  </div>
                ))}

              {/* VIDEO: Videos Editor */}
              {selectedPage === 'video' &&
                cmsState.videos.map((vid, idx) => (
                  <div
                    key={vid.id}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3"
                  >
                    <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                      Video #{idx + 1} · {vid.category}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        aria-label={`Judul video ${idx + 1}`}
                        value={vid.title}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            videos: prev.videos.map((v) =>
                              v.id === vid.id ? { ...v, title: e.target.value } : v
                            )
                          }))
                        }
                        className="sm:col-span-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-900 dark:text-white"
                      />
                      <input
                        type="text"
                        aria-label={`Durasi video ${idx + 1}`}
                        value={vid.duration}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            videos: prev.videos.map((v) =>
                              v.id === vid.id ? { ...v, duration: e.target.value } : v
                            )
                          }))
                        }
                        className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-mono-num text-slate-900 dark:text-white"
                      />
                    </div>
                    <input
                      type="text"
                      aria-label={`Subjudul video ${idx + 1}`}
                      value={vid.subtitle}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          videos: prev.videos.map((v) =>
                            v.id === vid.id ? { ...v, subtitle: e.target.value } : v
                          )
                        }))
                      }
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white"
                    />
                    <textarea
                      rows={2}
                      aria-label={`Deskripsi video ${idx + 1}`}
                      value={vid.description}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          videos: prev.videos.map((v) =>
                            v.id === vid.id ? { ...v, description: e.target.value } : v
                          )
                        }))
                      }
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
                    />
                    <SeoGeoFieldAssistant
                      text={vid.description}
                      fieldLabel={vid.title}
                      minChars={50}
                      maxChars={260}
                      onInsertKeyword={(kw) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          videos: prev.videos.map((v) =>
                            v.id === vid.id
                              ? { ...v, description: appendKeyword(v.description, kw) }
                              : v
                          )
                        }))
                      }
                    />
                  </div>
                ))}

              {/* BROSUR: Brochures Editor */}
              {selectedPage === 'brosur' &&
                cmsState.brochures.map((brc, idx) => (
                  <div
                    key={brc.id}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3"
                  >
                    <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                      Dokumen #{idx + 1} · {brc.code}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        aria-label={`Judul brosur ${idx + 1}`}
                        value={brc.title}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            brochures: prev.brochures.map((b) =>
                              b.id === brc.id ? { ...b, title: e.target.value } : b
                            )
                          }))
                        }
                        className="sm:col-span-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-900 dark:text-white"
                      />
                      <input
                        type="text"
                        aria-label={`Kode brosur ${idx + 1}`}
                        value={brc.code}
                        onChange={(e) =>
                          onUpdateState((prev) => ({
                            ...prev,
                            brochures: prev.brochures.map((b) =>
                              b.id === brc.id ? { ...b, code: e.target.value } : b
                            )
                          }))
                        }
                        className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-mono-num text-slate-900 dark:text-white"
                      />
                    </div>
                    <textarea
                      rows={2}
                      aria-label={`Subjudul brosur ${idx + 1}`}
                      value={brc.subtitle}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          brochures: prev.brochures.map((b) =>
                            b.id === brc.id ? { ...b, subtitle: e.target.value } : b
                          )
                        }))
                      }
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
                    />
                    <SeoGeoFieldAssistant
                      text={brc.subtitle}
                      fieldLabel={brc.title}
                      minChars={45}
                      maxChars={240}
                      onInsertKeyword={(kw) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          brochures: prev.brochures.map((b) =>
                            b.id === brc.id
                              ? { ...b, subtitle: appendKeyword(b.subtitle, kw) }
                              : b
                          )
                        }))
                      }
                    />
                  </div>
                ))}

              {/* KONTAK KAMI: Branches Add / Edit / Delete Manager */}
              {selectedPage === 'kontak-kami' && (
                <div className="space-y-4" data-testid="branches-manager-panel">
                  <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30">
                    <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200">
                      <MapPin className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                      <span>
                        Total cabang tampil di website &amp; peta Indonesia:{' '}
                        <strong>{cmsState.geoBranches.length} cabang aktif</strong>.
                      </span>
                    </div>
                    <button
                      type="button"
                      data-testid="add-branch-toggle"
                      onClick={() => setShowAddBranchForm((prev) => !prev)}
                      className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{showAddBranchForm ? 'Tutup Form Cabang' : 'Tambah Cabang Baru'}</span>
                    </button>
                  </div>

                  {showAddBranchForm && (
                    <div
                      className="p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-700/60 space-y-3"
                      data-testid="add-branch-form"
                    >
                      <div className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider">
                        Tambah Lokasi Cabang Resmi Baru
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div>
                          <label htmlFor="new-branch-city" className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                            Nama Kota / Cabang *
                          </label>
                          <input
                            id="new-branch-city"
                            type="text"
                            placeholder="Contoh: Yogyakarta"
                            value={newBranchCity}
                            onChange={(e) => setNewBranchCity(e.target.value)}
                            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="new-branch-province" className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                            Provinsi / Wilayah *
                          </label>
                          <input
                            id="new-branch-province"
                            type="text"
                            placeholder="Contoh: DI Yogyakarta"
                            value={newBranchProvince}
                            onChange={(e) => setNewBranchProvince(e.target.value)}
                            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="new-branch-wa" className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                            No. WhatsApp Cabang *
                          </label>
                          <input
                            id="new-branch-wa"
                            type="text"
                            placeholder="+62 812-xxxx-xxxx"
                            value={newBranchWa}
                            onChange={(e) => setNewBranchWa(e.target.value)}
                            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-mono-num text-slate-900 dark:text-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="new-branch-psh" className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                            Jam Terik Surya (PSH)
                          </label>
                          <input
                            id="new-branch-psh"
                            type="number"
                            step="0.1"
                            min="3"
                            max="7"
                            value={newBranchPsh}
                            onChange={(e) => setNewBranchPsh(e.target.value)}
                            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-mono-num text-slate-900 dark:text-white"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="new-branch-address" className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Alamat Lengkap Cabang
                        </label>
                        <input
                          id="new-branch-address"
                          type="text"
                          placeholder="Contoh: Jl. Magelang KM 5, Sleman, DI Yogyakarta"
                          value={newBranchAddress}
                          onChange={(e) => setNewBranchAddress(e.target.value)}
                          className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setShowAddBranchForm(false)}
                          className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer"
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          data-testid="submit-new-branch"
                          onClick={() => {
                            if (!newBranchCity.trim() || !newBranchWa.trim()) {
                              onNotify('Nama kota dan nomor WhatsApp cabang wajib diisi.');
                              return;
                            }
                            const created = createGeoBranchRecord(
                              {
                                city: newBranchCity,
                                province: newBranchProvince || 'Indonesia',
                                address: newBranchAddress,
                                whatsapp: newBranchWa,
                                peakSunHours: Number(newBranchPsh) || 4.5
                              },
                              cmsState.geoBranches
                            );
                            onUpdateState((prev) => ({
                              ...prev,
                              geoBranches: [...prev.geoBranches, created]
                            }));
                            setNewBranchCity('');
                            setNewBranchProvince('');
                            setNewBranchWa('');
                            setNewBranchAddress('');
                            setNewBranchPsh('4.5');
                            setShowAddBranchForm(false);
                            onNotify(`Cabang "${created.city}" berhasil ditambahkan ke website.`);
                          }}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
                        >
                          Simpan Cabang Baru
                        </button>
                      </div>
                    </div>
                  )}

                  {cmsState.geoBranches.map((branch, idx) => {
                    const isConfirmingDelete = confirmDeleteBranchId === branch.id;
                    return (
                      <div
                        key={branch.id}
                        data-testid={`branch-editor-card-${branch.id}`}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                            Cabang #{String(idx + 1).padStart(2, '0')} · {branch.city} ({branch.province})
                          </div>
                          {isConfirmingDelete ? (
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                data-testid={`confirm-delete-branch-${branch.id}`}
                                onClick={() => {
                                  onUpdateState((prev) => ({
                                    ...prev,
                                    geoBranches: removeGeoBranchRecord(prev.geoBranches, branch.id)
                                  }));
                                  setConfirmDeleteBranchId(null);
                                  onNotify(`Cabang "${branch.city}" berhasil dihapus.`);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold cursor-pointer"
                              >
                                Ya, Hapus Cabang
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteBranchId(null)}
                                className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-bold cursor-pointer"
                              >
                                Batal
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              data-testid={`delete-branch-${branch.id}`}
                              onClick={() => setConfirmDeleteBranchId(branch.id)}
                              className="px-2.5 py-1 rounded-lg border border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Hapus Cabang</span>
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                          <input
                            type="text"
                            aria-label={`Nama kota cabang ${idx + 1}`}
                            value={branch.city}
                            onChange={(e) =>
                              onUpdateState((prev) => ({
                                ...prev,
                                geoBranches: prev.geoBranches.map((b) =>
                                  b.id === branch.id ? { ...b, city: e.target.value } : b
                                )
                              }))
                            }
                            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-900 dark:text-white"
                          />
                          <input
                            type="text"
                            aria-label={`Provinsi cabang ${idx + 1}`}
                            value={branch.province}
                            onChange={(e) =>
                              onUpdateState((prev) => ({
                                ...prev,
                                geoBranches: prev.geoBranches.map((b) =>
                                  b.id === branch.id ? { ...b, province: e.target.value } : b
                                )
                              }))
                            }
                            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white"
                          />
                          <input
                            type="text"
                            aria-label={`Nomor WhatsApp cabang ${idx + 1}`}
                            value={branch.whatsapp}
                            onChange={(e) =>
                              onUpdateState((prev) => ({
                                ...prev,
                                geoBranches: updateBranchWhatsApp(
                                  prev.geoBranches,
                                  branch.id,
                                  e.target.value
                                )
                              }))
                            }
                            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-mono-num text-slate-900 dark:text-white"
                          />
                          <input
                            type="text"
                            aria-label={`Alamat cabang ${idx + 1}`}
                            value={branch.address}
                            onChange={(e) =>
                              onUpdateState((prev) => ({
                                ...prev,
                                geoBranches: prev.geoBranches.map((b) =>
                                  b.id === branch.id ? { ...b, address: e.target.value } : b
                                )
                              }))
                            }
                            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-900 dark:text-white"
                          />
                        </div>
                        <input
                          type="text"
                          aria-label={`Judul Local SEO cabang ${idx + 1}`}
                          value={branch.localSeoTitle}
                          onChange={(e) =>
                            onUpdateState((prev) => ({
                              ...prev,
                              geoBranches: prev.geoBranches.map((b) =>
                                b.id === branch.id ? { ...b, localSeoTitle: e.target.value } : b
                              )
                            }))
                          }
                          className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-900 dark:text-white"
                        />
                        <textarea
                          rows={2}
                          aria-label={`Deskripsi Local SEO cabang ${idx + 1}`}
                          value={branch.localSeoDescription}
                          onChange={(e) =>
                            onUpdateState((prev) => ({
                              ...prev,
                              geoBranches: prev.geoBranches.map((b) =>
                                b.id === branch.id
                                  ? { ...b, localSeoDescription: e.target.value }
                                  : b
                              )
                            }))
                          }
                          className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
                        />
                        <SeoGeoFieldAssistant
                          text={branch.localSeoDescription}
                          fieldLabel={`Local GEO ${branch.city}`}
                          minChars={60}
                          maxChars={260}
                          onInsertKeyword={(kw) =>
                            onUpdateState((prev) => ({
                              ...prev,
                              geoBranches: prev.geoBranches.map((b) =>
                                b.id === branch.id
                                  ? {
                                      ...b,
                                      localSeoDescription: appendKeyword(b.localSeoDescription, kw)
                                    }
                                  : b
                              )
                            }))
                          }
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
