import React, { useState } from 'react';
import {
  Sun,
  Moon,
  Plus,
  Trash2,
  CheckCircle2,
  Copy,
  Download,
  ArrowLeft,
  RotateCcw,
  ExternalLink,
  Search,
  Menu
} from 'lucide-react';
import {
  AnimationIntensity,
  AppCmsState,
  FaqItem,
  PortfolioProject,
  WeatherCondition
} from '../types/solar';
import { formatRupiah } from '../utils/solarCalculations';
import { generatePhpProjectFiles } from '../utils/phpSqlGenerator';
import {
  PROJECT_COMMERCIAL_IMG,
  PROJECT_INDUSTRIAL_IMG,
  HERO_SOLAR_VILLA_IMG,
  HARDWARE_INVERTER_IMG
} from '../data/initialData';
import {
  SEO_KEYWORD_AUDIT_CATEGORIES,
  SEO_AUDIT_PDF_FILENAME,
  SEO_AUDIT_PDF_PUBLIC_URL,
  getSeoAuditSummary
} from '../data/seoKeywordAuditReport';
import { useTheme } from '../context/ThemeContext';
import { AdminSidebar, AdminSectionId } from './admin/AdminSidebar';
import { WebsiteContentEditor } from './admin/WebsiteContentEditor';
import { LeadsCrmManager } from './admin/LeadsCrmManager';
import { ArticleWysiwygEditor } from './admin/ArticleWysiwygEditor';
import { SeoGeoFieldAssistant } from './admin/SeoGeoFieldAssistant';
import { ImageUploadField } from './admin/ImageUploadField';
import { TestimonialsManager } from './admin/TestimonialsManager';

interface AdminCmsDashboardProps {
  cmsState: AppCmsState;
  onUpdateState: (updater: (prev: AppCmsState) => AppCmsState) => void;
  onResetDefault: () => void;
  onBackToPublicSite: () => void;
}

const SECTION_TITLES: Record<AdminSectionId, { title: string; subtitle: string }> = {
  'konten-website': {
    title: 'Edit Konten Website',
    subtitle: 'Wording, Gambar, Logo, Testimoni, Menu Navigasi & Info Footer (dengan SEO & GEO Assistant)'
  },
  testimoni: {
    title: 'Edit Testimoni Pelanggan',
    subtitle: 'Kelola ulasan klien, perbandingan tagihan PLN sebelum & sesudah PLTS, rating & SEO'
  },
  'leads-crm': {
    title: 'Form Masuk & Follow Up (CRM)',
    subtitle: 'Kelola seluruh isian formulir, status pipeline, dan catatan follow-up klien'
  },
  'artikel-blog': {
    title: 'Artikel & Blog Edukasi (WYSIWYG)',
    subtitle: 'Editor visual lengkap dengan sisip gambar, Featured Image, kategori, tag & indikator SEO'
  },
  'layanan-portofolio': {
    title: 'Layanan & Portofolio Proyek',
    subtitle: 'Tambah, kelola gambar proyek, dan optimasi SEO studi kasus PLTS'
  },
  'animasi-hero': {
    title: 'Kontrol Animasi Matahari & Simulasi',
    subtitle: 'Atur intensitas sinar matahari, kecepatan aliran energi, dan cuaca default'
  },
  'kalkulator-roi': {
    title: 'Konfigurasi Rumus Kalkulator ROI',
    subtitle: 'Sesuaikan tarif listrik PLN, harga per kWp, dan kapasitas panel acuan'
  },
  'faq-schema': {
    title: 'Manajemen FAQ Schema (JSON-LD)',
    subtitle: 'Kelola daftar Tanya Jawab untuk Google Rich Results & AI Overview'
  },
  'seo-geo': {
    title: 'Kontrol SEO, GEO Kota & Laporan Audit PDF',
    subtitle: 'Audit 96 keyword strategis, meta global, dan jaringan 14 cabang nasional'
  },
  'php-mysql': {
    title: 'Export Source Code PHP 8 & MySQL',
    subtitle: 'Sinkronisasi otomatis seluruh data CMS ke skema SQL & kode produksi PHP'
  }
};

export const AdminCmsDashboard: React.FC<AdminCmsDashboardProps> = ({
  cmsState,
  onUpdateState,
  onResetDefault,
  onBackToPublicSite
}) => {
  const { isDark, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<AdminSectionId>('konten-website');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);
  const [saveToast, setSaveToast] = useState<string>('');
  const [selectedCodeIndex, setSelectedCodeIndex] = useState<number>(0);
  const [copiedFile, setCopiedFile] = useState<string>('');
  const [selectedAuditCategory, setSelectedAuditCategory] = useState<string>('all');
  const [auditSearchQuery, setAuditSearchQuery] = useState<string>('');

  const seoAuditSummary = getSeoAuditSummary();
  const newLeadsCount = cmsState.leads.filter((l) => l.status === 'Baru').length;

  // New Project Form state
  const [newProjectTitle, setNewProjectTitle] = useState<string>('');
  const [newProjectCity, setNewProjectCity] = useState<string>('Jakarta');
  const [newProjectType, setNewProjectType] = useState<'Residensial' | 'Komersial' | 'Industri'>('Komersial');
  const [newProjectKwp, setNewProjectKwp] = useState<number>(85);
  const [newProjectSavings, setNewProjectSavings] = useState<number>(17500000);
  const [newProjectImage, setNewProjectImage] = useState<string>(PROJECT_COMMERCIAL_IMG);
  const [newProjectSummary, setNewProjectSummary] = useState<string>('');

  // New FAQ Form state
  const [newFaqQuestion, setNewFaqQuestion] = useState<string>('');
  const [newFaqAnswer, setNewFaqAnswer] = useState<string>('');
  const [newFaqCategory, setNewFaqCategory] = useState<FaqItem['category']>('Teknis');

  const triggerSavedMessage = (msg: string) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(''), 3500);
  };

  const phpFiles = generatePhpProjectFiles(cmsState);
  const currentCodeArtifact = phpFiles[selectedCodeIndex] || phpFiles[0];

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectTitle.trim()) return;
    const created: PortfolioProject = {
      id: `prj-${Date.now()}`,
      title: newProjectTitle.trim(),
      clientType: newProjectType,
      city: newProjectCity,
      capacityKwp: Number(newProjectKwp) || 50,
      systemType: 'On-Grid',
      monthlySavingsIdr: Number(newProjectSavings) || 10000000,
      co2ReducedTonPerYear: Math.round((Number(newProjectKwp) || 50) * 1.15),
      installedYear: 2026,
      panelBrand: 'LONGi Hi-MO 6 575Wp Tier-1',
      inverterBrand: 'Huawei SUN2000 Smart Inverter',
      imageUrl: newProjectImage || PROJECT_COMMERCIAL_IMG,
      summary:
        newProjectSummary.trim() ||
        'Instalasi sistem PLTS Atap berstandar EPC Tier-1 oleh tim PT. Primalayan Citra Mandiri.'
    };
    onUpdateState((prev) => ({
      ...prev,
      projects: [created, ...prev.projects]
    }));
    setNewProjectTitle('');
    setNewProjectSummary('');
    triggerSavedMessage('Proyek portofolio baru berhasil ditambahkan ke Website & Database MySQL!');
  };

  const handleAddFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaqQuestion.trim() || !newFaqAnswer.trim()) return;
    const created: FaqItem = {
      id: `faq-${Date.now()}`,
      question: newFaqQuestion.trim(),
      answer: newFaqAnswer.trim(),
      category: newFaqCategory
    };
    onUpdateState((prev) => ({
      ...prev,
      faqs: [created, ...prev.faqs]
    }));
    setNewFaqQuestion('');
    setNewFaqAnswer('');
    triggerSavedMessage('Item FAQ Schema baru berhasil ditambahkan!');
  };

  const handleCopyCode = (code: string, filename: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedFile(filename);
    setTimeout(() => setCopiedFile(''), 2500);
  };

  const handleDownloadFile = (code: string, filename: string) => {
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename.replace(/\//g, '_');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const activeMeta = SECTION_TITLES[activeSection];

  return (
    <div
      className="min-h-screen flex bg-slate-100 dark:bg-[#070D1A] text-slate-900 dark:text-slate-100 transition-colors duration-200"
      data-testid="admin-cms-dashboard"
    >
      {/* PERSISTENT LEFT SIDEBAR NAVIGATION */}
      <AdminSidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        newLeadsCount={newLeadsCount}
        totalLeadsCount={cmsState.leads.length}
        articlesCount={cmsState.articles.length}
        testimonialsCount={cmsState.testimonials.length}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* RIGHT MAIN WORKSPACE */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Compact Sticky Admin Topbar */}
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#0B1528]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                aria-label="Buka Menu Utama Admin CMS"
                className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white truncate">
                  {activeMeta.title}
                </h1>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">
                  {activeMeta.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                data-testid="theme-toggle"
                aria-pressed={isDark}
                aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="px-2.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-amber-400 text-xs font-bold flex items-center gap-1.5 hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
              >
                {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline text-slate-700 dark:text-slate-200">
                  {isDark ? 'Light' : 'Dark'}
                </span>
              </button>

              <a
                href={SEO_AUDIT_PDF_PUBLIC_URL}
                download={SEO_AUDIT_PDF_FILENAME}
                data-testid="download-seo-pdf-header"
                className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Laporan Keyword (PDF)</span>
                <span className="md:hidden">PDF</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  onResetDefault();
                  triggerSavedMessage('Data CMS dikembalikan ke pengaturan awal.');
                }}
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">Reset Default</span>
              </button>

              <button
                type="button"
                onClick={onBackToPublicSite}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shadow-xs"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Lihat Website Live</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Canvas */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          {saveToast && (
            <div
              role="status"
              className="mb-6 p-4 rounded-xl bg-emerald-900 text-white text-xs sm:text-sm font-semibold flex items-center gap-2.5 shadow-md"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{saveToast}</span>
            </div>
          )}

          {/* 1. EDIT KONTEN WEBSITE (Wording, Gambar, Logo, Testimoni, Menu, Footer + SEO/GEO) */}
          {activeSection === 'konten-website' && (
            <WebsiteContentEditor
              cmsState={cmsState}
              onUpdateState={onUpdateState}
              onNotify={triggerSavedMessage}
            />
          )}

          {/* 1B. EDIT TESTIMONI PELANGGAN */}
          {activeSection === 'testimoni' && (
            <TestimonialsManager
              cmsState={cmsState}
              onUpdateState={onUpdateState}
              onNotify={triggerSavedMessage}
            />
          )}

          {/* 2. FORM MASUK & FOLLOW UP (LEADS CRM) */}
          {activeSection === 'leads-crm' && (
            <LeadsCrmManager
              cmsState={cmsState}
              onUpdateState={onUpdateState}
              onNotify={triggerSavedMessage}
            />
          )}

          {/* 3. ARTIKEL & BLOG (WYSIWYG + IMAGE + FEATURED IMAGE + SEO + KATEGORI + TAG) */}
          {activeSection === 'artikel-blog' && (
            <ArticleWysiwygEditor
              cmsState={cmsState}
              onUpdateState={onUpdateState}
              onNotify={triggerSavedMessage}
            />
          )}

          {/* 4. LAYANAN & PORTOFOLIO */}
          {activeSection === 'layanan-portofolio' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              <div className="xl:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Tambah Proyek Portofolio Baru
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-5">
                  Proyek otomatis tampil di halaman Portofolio website dan masuk ke skrip MySQL.
                </p>

                <form onSubmit={handleAddProject} className="space-y-4">
                  <div>
                    <label htmlFor="new-prj-title" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Nama Proyek / Klien *
                    </label>
                    <input
                      id="new-prj-title"
                      type="text"
                      required
                      placeholder="Contoh: PLTS Atap Pabrik Otomotif Karawang 250 kWp"
                      value={newProjectTitle}
                      onChange={(e) => setNewProjectTitle(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
                    />
                    <SeoGeoFieldAssistant
                      text={newProjectTitle}
                      fieldLabel="Judul Proyek"
                      minChars={25}
                      maxChars={95}
                      onInsertKeyword={(kw) =>
                        setNewProjectTitle((prev) => (prev ? `${prev} — ${kw}` : kw))
                      }
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="new-prj-type" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Kategori Klien
                      </label>
                      <select
                        id="new-prj-type"
                        value={newProjectType}
                        onChange={(e) =>
                          setNewProjectType(e.target.value as 'Residensial' | 'Komersial' | 'Industri')
                        }
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                      >
                        <option value="Residensial">Residensial</option>
                        <option value="Komersial">Komersial</option>
                        <option value="Industri">Industri</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="new-prj-city" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Kota Lokasi
                      </label>
                      <input
                        id="new-prj-city"
                        type="text"
                        value={newProjectCity}
                        onChange={(e) => setNewProjectCity(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="new-prj-kwp" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Kapasitas (kWp)
                      </label>
                      <input
                        id="new-prj-kwp"
                        type="number"
                        step="0.5"
                        value={newProjectKwp}
                        onChange={(e) => setNewProjectKwp(Number(e.target.value))}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3 py-2 text-sm font-mono-num"
                      />
                    </div>
                    <div>
                      <label htmlFor="new-prj-sav" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Hemat / Bulan (Rp)
                      </label>
                      <input
                        id="new-prj-sav"
                        type="number"
                        step="500000"
                        value={newProjectSavings}
                        onChange={(e) => setNewProjectSavings(Number(e.target.value))}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3 py-2 text-sm font-mono-num"
                      />
                    </div>
                  </div>

                  <ImageUploadField
                    id="new-prj-img"
                    label="Foto Proyek Portofolio"
                    value={newProjectImage}
                    defaultValue={PROJECT_COMMERCIAL_IMG}
                    previewClassName="h-28 w-full object-cover"
                    presets={[
                      { label: 'Komersial', url: PROJECT_COMMERCIAL_IMG },
                      { label: 'Industri', url: PROJECT_INDUSTRIAL_IMG },
                      { label: 'Villa Surya', url: HERO_SOLAR_VILLA_IMG },
                      { label: 'Inverter', url: HARDWARE_INVERTER_IMG }
                    ]}
                    onChange={setNewProjectImage}
                  />

                  <div>
                    <label htmlFor="new-prj-desc" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Ringkasan Teknis Proyek
                    </label>
                    <textarea
                      id="new-prj-desc"
                      rows={3}
                      placeholder="Deskripsi singkat instalasi, ROI, dan pengurangan karbon..."
                      value={newProjectSummary}
                      onChange={(e) => setNewProjectSummary(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
                    />
                    <SeoGeoFieldAssistant
                      text={newProjectSummary}
                      fieldLabel="Ringkasan Proyek"
                      minChars={50}
                      maxChars={260}
                      onInsertKeyword={(kw) =>
                        setNewProjectSummary((prev) => (prev ? `${prev} ${kw}` : kw))
                      }
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambahkan Proyek ke Portofolio</span>
                  </button>
                </form>
              </div>

              <div className="xl:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Daftar Proyek Portofolio Aktif ({cmsState.projects.length} Proyek)
                </h2>
                <div className="space-y-3">
                  {cmsState.projects.map((prj) => (
                    <div
                      key={prj.id}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5">
                        <img
                          src={prj.imageUrl}
                          alt={prj.title}
                          className="w-16 h-16 rounded-lg object-cover shrink-0 border border-slate-200 dark:border-slate-800"
                        />
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {prj.clientType} · {prj.city} · {prj.systemType} · {prj.installedYear}
                          </div>
                          <h3 className="font-bold text-slate-900 dark:text-white text-sm mt-0.5">
                            {prj.title}
                          </h3>
                          <div className="text-xs font-mono-num text-emerald-700 dark:text-emerald-400 font-semibold mt-1">
                            Kapasitas {prj.capacityKwp} kWp · Hemat {formatRupiah(prj.monthlySavingsIdr)}/bln
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateState((prev) => ({
                            ...prev,
                            projects: prev.projects.filter((p) => p.id !== prj.id)
                          }));
                          triggerSavedMessage('Proyek berhasil dihapus.');
                        }}
                        aria-label={`Hapus proyek ${prj.title}`}
                        className="p-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 self-start sm:self-center cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 5. ANIMASI MATAHARI & SIMULASI */}
          {activeSection === 'animasi-hero' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 max-w-3xl space-y-6">
              <div>
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase">
                  Khusus Preferensi Klien Visual &amp; Interaktif
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                  Pengaturan Animasi Matahari &amp; Aliran Energi
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  Atur intensitas animasi sinar matahari, kecepatan aliran partikel listrik ke panel surya, dan kondisi waktu bawaan saat halaman dibuka.
                </p>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
                  Mode Keramaian Animasi Website:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(
                    [
                      { id: 'penuh', title: 'Penuh & Atraktif', desc: 'Sinar & Partikel Aktif' },
                      { id: 'elegan', title: 'Elegan & Halus', desc: 'Transisi Korporat' },
                      { id: 'hemat', title: 'Hemat Daya', desc: 'Minim Gerakan' }
                    ] as { id: AnimationIntensity; title: string; desc: string }[]
                  ).map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        onUpdateState((prev) => ({
                          ...prev,
                          animationConfig: { ...prev.animationConfig, intensity: preset.id }
                        }));
                        triggerSavedMessage(`Mode animasi diubah ke: ${preset.title.toUpperCase()}`);
                      }}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        cmsState.animationConfig.intensity === preset.id
                          ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-500 dark:border-amber-400 text-slate-900 dark:text-white'
                          : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="text-xs font-bold">{preset.title}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {preset.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 cursor-pointer">
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      Tampilkan Efek Sinar Korona Matahari Menyinari Panel Surya
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Menampilkan berkas cahaya keemasan dan rotasi korona matahari pada atap bangunan
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={cmsState.animationConfig.sunRaysEnabled}
                    onChange={(e) => {
                      onUpdateState((prev) => ({
                        ...prev,
                        animationConfig: {
                          ...prev.animationConfig,
                          sunRaysEnabled: e.target.checked
                        }
                      }));
                      triggerSavedMessage('Pengaturan efek sinar matahari diperbarui.');
                    }}
                    className="w-5 h-5 accent-amber-600 cursor-pointer"
                  />
                </label>

                <label className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 cursor-pointer">
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      Putar Otomatis Siklus Matahari (Pagi 06:00 ➔ Malam 20:00)
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Matahari bergerak otomatis melintasi atap rumah saat pengunjung membuka halaman
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={cmsState.animationConfig.autoCycleTime}
                    onChange={(e) => {
                      onUpdateState((prev) => ({
                        ...prev,
                        animationConfig: {
                          ...prev.animationConfig,
                          autoCycleTime: e.target.checked
                        }
                      }));
                      triggerSavedMessage('Siklus otomatis matahari diperbarui.');
                    }}
                    className="w-5 h-5 accent-amber-600 cursor-pointer"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cms-particle-speed" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Kecepatan Aliran Partikel Listrik
                  </label>
                  <select
                    id="cms-particle-speed"
                    value={cmsState.animationConfig.particleFlowSpeed}
                    onChange={(e) => {
                      onUpdateState((prev) => ({
                        ...prev,
                        animationConfig: {
                          ...prev.animationConfig,
                          particleFlowSpeed: Number(e.target.value)
                        }
                      }));
                      triggerSavedMessage('Kecepatan partikel energi diperbarui.');
                    }}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-sm font-medium bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                  >
                    <option value={1}>1x — Tenang &amp; Halus</option>
                    <option value={2}>2x — Standar Dinamis</option>
                    <option value={3}>3x — Cepat &amp; Berenergi Tinggi</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="cms-default-weather" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Cuaca Default Saat Dibuka
                  </label>
                  <select
                    id="cms-default-weather"
                    value={cmsState.animationConfig.defaultWeather}
                    onChange={(e) => {
                      onUpdateState((prev) => ({
                        ...prev,
                        animationConfig: {
                          ...prev.animationConfig,
                          defaultWeather: e.target.value as WeatherCondition
                        }
                      }));
                      triggerSavedMessage('Cuaca default simulasi diperbarui.');
                    }}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-sm font-medium bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                  >
                    <option value="cerah">Siang Cerah Terik (100% Iradiasi)</option>
                    <option value="berawan">Siang Berawan (42% Iradiasi)</option>
                    <option value="malam">Malam Hari (Mode Baterai Hybrid)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* 6. RUMUS KALKULATOR ROI */}
          {activeSection === 'kalkulator-roi' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 max-w-2xl space-y-5">
              <div>
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase">
                  Parameter Engineering PLTS
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                  Konfigurasi Rumus Kalkulator PLTS
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="cfg-tariff" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Tarif Dasar Listrik PLN (Rp / kWh)
                  </label>
                  <input
                    id="cfg-tariff"
                    type="number"
                    step="10"
                    value={cmsState.calculatorConfig.plnTariffPerKwh}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        calculatorConfig: {
                          ...prev.calculatorConfig,
                          plnTariffPerKwh: Number(e.target.value)
                        }
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm font-mono-num"
                  />
                </div>

                <div>
                  <label htmlFor="cfg-ongrid" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Harga Investasi PLTS On-Grid per kWp (Rp)
                  </label>
                  <input
                    id="cfg-ongrid"
                    type="number"
                    step="250000"
                    value={cmsState.calculatorConfig.pricePerKwpOnGrid}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        calculatorConfig: {
                          ...prev.calculatorConfig,
                          pricePerKwpOnGrid: Number(e.target.value)
                        }
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm font-mono-num"
                  />
                </div>

                <div>
                  <label htmlFor="cfg-hybrid" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Harga Investasi PLTS Hybrid + Baterai per kWp (Rp)
                  </label>
                  <input
                    id="cfg-hybrid"
                    type="number"
                    step="250000"
                    value={cmsState.calculatorConfig.pricePerKwpHybrid}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        calculatorConfig: {
                          ...prev.calculatorConfig,
                          pricePerKwpHybrid: Number(e.target.value)
                        }
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm font-mono-num"
                  />
                </div>

                <div>
                  <label htmlFor="cfg-wp" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Kapasitas Modul Panel Surya Acuan (Wp / Panel)
                  </label>
                  <input
                    id="cfg-wp"
                    type="number"
                    step="10"
                    value={cmsState.calculatorConfig.panelWattPeak}
                    onChange={(e) =>
                      onUpdateState((prev) => ({
                        ...prev,
                        calculatorConfig: {
                          ...prev.calculatorConfig,
                          panelWattPeak: Number(e.target.value)
                        }
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm font-mono-num"
                  />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    triggerSavedMessage('Rumus Kalkulator PLTS berhasil diperbarui secara live!')
                  }
                  className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer"
                >
                  Simpan Parameter Rumus Kalkulator
                </button>
              </div>
            </div>
          )}

          {/* 7. FAQ SCHEMA (Q&A AI) */}
          {activeSection === 'faq-schema' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              <div className="xl:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Tambah Tanya Jawab Baru (FAQ Schema JSON-LD)
                </h2>
                <form onSubmit={handleAddFaq} className="space-y-4">
                  <div>
                    <label htmlFor="faq-cat" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Kategori FAQ
                    </label>
                    <select
                      id="faq-cat"
                      value={newFaqCategory}
                      onChange={(e) => setNewFaqCategory(e.target.value as FaqItem['category'])}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3 py-2 text-sm"
                    >
                      <option value="Teknis">Teknis</option>
                      <option value="Biaya & ROI">Biaya &amp; ROI</option>
                      <option value="Regulasi PLN">Regulasi PLN</option>
                      <option value="Garansi">Garansi</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="faq-q" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Pertanyaan Pelanggan *
                    </label>
                    <input
                      id="faq-q"
                      type="text"
                      required
                      placeholder="Contoh: Apakah panel surya tetap menghasilkan listrik saat mendung?"
                      value={newFaqQuestion}
                      onChange={(e) => setNewFaqQuestion(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="faq-a" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Jawaban Resmi *
                    </label>
                    <textarea
                      id="faq-a"
                      rows={4}
                      required
                      placeholder="Tuliskan jawaban lengkap dengan data nyata (kWp, %, tahun) untuk AI Search..."
                      value={newFaqAnswer}
                      onChange={(e) => setNewFaqAnswer(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
                    />
                    <SeoGeoFieldAssistant
                      text={`${newFaqQuestion} ${newFaqAnswer}`}
                      fieldLabel="Jawaban FAQ"
                      minChars={60}
                      maxChars={450}
                      onInsertKeyword={(kw) =>
                        setNewFaqAnswer((prev) => (prev ? `${prev} ${kw}` : kw))
                      }
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
                  >
                    Tambah FAQ Baru
                  </button>
                </form>
              </div>

              <div className="xl:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3 max-h-[700px] overflow-y-auto">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Daftar FAQ Terbit ({cmsState.faqs.length})
                </h2>
                {cmsState.faqs.map((faq) => (
                  <div
                    key={faq.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3 text-xs"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase">
                        {faq.category}
                      </span>
                      <div className="font-bold text-slate-900 dark:text-white mt-0.5">
                        {faq.question}
                      </div>
                      <div className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                        {faq.answer}
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label={`Hapus FAQ ${faq.question}`}
                      onClick={() => {
                        onUpdateState((prev) => ({
                          ...prev,
                          faqs: prev.faqs.filter((f) => f.id !== faq.id)
                        }));
                        triggerSavedMessage('Item FAQ dihapus.');
                      }}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 8. KONTROL SEO, GEO MULTI-KOTA & LAPORAN PDF 96 KEYWORD */}
          {activeSection === 'seo-geo' && (
            <div className="space-y-6">
              <div
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-5"
                data-testid="seo-keyword-audit-panel"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        Audit Lokasi Keyword Klien · {seoAuditSummary.installedKeywords}/{seoAuditSummary.totalKeywords} Terpasang ({seoAuditSummary.coveragePercent}%)
                      </span>
                    </div>
                    <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                      Laporan PDF Pemetaan Lokasi {seoAuditSummary.totalKeywords} Keyword Strategis SEO &amp; GEO
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <a
                      href={SEO_AUDIT_PDF_PUBLIC_URL}
                      download={SEO_AUDIT_PDF_FILENAME}
                      data-testid="download-seo-pdf-tab"
                      className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 shadow-sm whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" />
                      <span>Unduh Laporan Audit Keyword (PDF)</span>
                    </a>
                    <a
                      href={SEO_AUDIT_PDF_PUBLIC_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Pratinjau PDF</span>
                    </a>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <label htmlFor="seo-audit-search" className="sr-only">
                      Cari keyword atau lokasi halaman
                    </label>
                    <input
                      id="seo-audit-search"
                      type="text"
                      placeholder="Cari keyword atau lokasi penempatan..."
                      value={auditSearchQuery}
                      onChange={(e) => setAuditSearchQuery(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white pl-10 pr-4 py-2.5 text-sm"
                    />
                  </div>
                  <div className="md:w-72">
                    <label htmlFor="seo-audit-category" className="sr-only">
                      Filter kategori keyword
                    </label>
                    <select
                      id="seo-audit-category"
                      value={selectedAuditCategory}
                      onChange={(e) => setSelectedAuditCategory(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm font-medium"
                    >
                      <option value="all">Semua Kategori ({seoAuditSummary.totalKeywords} Keyword)</option>
                      {SEO_KEYWORD_AUDIT_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.number}. {cat.title} ({cat.entries.length})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 max-h-96 overflow-y-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="bg-slate-100 dark:bg-slate-950 sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800">
                      <tr>
                        <th className="py-3 px-3 font-bold text-slate-700 dark:text-slate-300 w-10">No</th>
                        <th className="py-3 px-3 font-bold text-slate-700 dark:text-slate-300">Keyword Target</th>
                        <th className="py-3 px-3 font-bold text-slate-700 dark:text-slate-300">Kategori</th>
                        <th className="py-3 px-3 font-bold text-slate-700 dark:text-slate-300 w-28">Status</th>
                        <th className="py-3 px-3 font-bold text-slate-700 dark:text-slate-300">Lokasi Penempatan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {(() => {
                        const q = auditSearchQuery.trim().toLowerCase();
                        let rowIndex = 0;
                        const rows = SEO_KEYWORD_AUDIT_CATEGORIES.filter(
                          (cat) => selectedAuditCategory === 'all' || cat.id === selectedAuditCategory
                        ).flatMap((cat) =>
                          cat.entries
                            .filter(
                              (entry) =>
                                !q ||
                                entry.keyword.toLowerCase().includes(q) ||
                                entry.locations.toLowerCase().includes(q) ||
                                entry.intent.toLowerCase().includes(q) ||
                                cat.title.toLowerCase().includes(q)
                            )
                            .map((entry) => {
                              rowIndex += 1;
                              return (
                                <tr
                                  key={`${cat.id}-${entry.keyword}-${rowIndex}`}
                                  className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                                >
                                  <td className="py-2.5 px-3 font-mono-num text-slate-500">{rowIndex}</td>
                                  <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">
                                    {entry.keyword}
                                  </td>
                                  <td className="py-2.5 px-3 text-slate-600 dark:text-slate-400">
                                    {cat.number}. {cat.title}
                                  </td>
                                  <td className="py-2.5 px-3">
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold border border-emerald-200 dark:border-emerald-800 whitespace-nowrap">
                                      ✓ Terpasang
                                    </span>
                                  </td>
                                  <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">
                                    {entry.locations}
                                  </td>
                                </tr>
                              );
                            })
                        );
                        return rows.length > 0 ? (
                          rows
                        ) : (
                          <tr>
                            <td colSpan={5} className="py-8 text-center text-slate-500">
                              Tidak ada keyword yang cocok.
                            </td>
                          </tr>
                        );
                      })()}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Meta Tag Global, Schema.org JSON-LD &amp; Sitasi AI
                  </h2>

                  <div>
                    <label htmlFor="seo-title" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Global Meta Title:
                    </label>
                    <input
                      id="seo-title"
                      type="text"
                      value={cmsState.seoConfig.metaTitle}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          seoConfig: { ...prev.seoConfig, metaTitle: e.target.value }
                        }))
                      }
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
                    />
                    <SeoGeoFieldAssistant
                      text={cmsState.seoConfig.metaTitle}
                      fieldLabel="Meta Title"
                      minChars={35}
                      maxChars={95}
                      onInsertKeyword={(kw) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          seoConfig: { ...prev.seoConfig, metaTitle: `${prev.seoConfig.metaTitle} | ${kw}` }
                        }))
                      }
                    />
                  </div>

                  <div>
                    <label htmlFor="seo-desc" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Global Meta Description:
                    </label>
                    <textarea
                      id="seo-desc"
                      rows={3}
                      value={cmsState.seoConfig.metaDescription}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          seoConfig: { ...prev.seoConfig, metaDescription: e.target.value }
                        }))
                      }
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
                    />
                    <SeoGeoFieldAssistant
                      text={cmsState.seoConfig.metaDescription}
                      fieldLabel="Meta Description"
                      minChars={100}
                      maxChars={240}
                      onInsertKeyword={(kw) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          seoConfig: { ...prev.seoConfig, metaDescription: `${prev.seoConfig.metaDescription} ${kw}` }
                        }))
                      }
                    />
                  </div>

                  <div>
                    <label htmlFor="seo-geo-ai" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Ringkasan Entitas GEO (Untuk Google AI Overview / Gemini / ChatGPT):
                    </label>
                    <textarea
                      id="seo-geo-ai"
                      rows={4}
                      value={cmsState.seoConfig.geoAiCitationText}
                      onChange={(e) =>
                        onUpdateState((prev) => ({
                          ...prev,
                          seoConfig: { ...prev.seoConfig, geoAiCitationText: e.target.value }
                        }))
                      }
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
                    />
                    <SeoGeoFieldAssistant
                      text={cmsState.seoConfig.geoAiCitationText}
                      fieldLabel="Ringkasan GEO AI"
                      minChars={120}
                      maxChars={600}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => triggerSavedMessage('Konfigurasi SEO & GEO AI berhasil diperbarui!')}
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
                  >
                    Simpan Pengaturan SEO &amp; GEO
                  </button>
                </div>

                <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Jaringan Cabang &amp; Iradiasi Surya Kota ({cmsState.geoBranches.length} Kota)
                  </h2>
                  <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
                    {cmsState.geoBranches.map((branch) => (
                      <div
                        key={branch.id}
                        className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-slate-900 dark:text-white text-sm">
                            {branch.city} — {branch.province}
                          </span>
                          <span className="font-mono-num text-xs font-semibold text-amber-700 dark:text-amber-400">
                            PSH: {branch.peakSunHours} Jam/Hari · {branch.totalInstalledMw} MWp
                          </span>
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-300">
                          {branch.localSeoTitle}
                        </div>
                        <div className="text-[11px] font-mono-num text-slate-500 dark:text-slate-400">
                          URL Slug: /{branch.slug}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 9. EXPORT KODE PHP & MYSQL */}
          {activeSection === 'php-mysql' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
              <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    Generator Source Code PHP 8 (PDO) &amp; Skema MySQL (`.sql`)
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Seluruh perubahan konten, artikel, prospek, dan rumus kalkulator otomatis ter-compile ke file SQL &amp; PHP di bawah ini.
                  </p>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyCode(currentCodeArtifact.code, currentCodeArtifact.filename)
                    }
                    className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                    <span>
                      {copiedFile === currentCodeArtifact.filename ? 'Berhasil Disalin!' : 'Salin Kode'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleDownloadFile(currentCodeArtifact.code, currentCodeArtifact.filename)
                    }
                    className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Unduh {currentCodeArtifact.filename}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 p-4 space-y-2 bg-slate-50 dark:bg-slate-950">
                  {phpFiles.map((file, idx) => (
                    <button
                      key={file.filename}
                      type="button"
                      onClick={() => setSelectedCodeIndex(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                        selectedCodeIndex === idx
                          ? 'bg-[#0B1528] text-white border-[#0B1528] dark:border-amber-400'
                          : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="font-mono-num text-xs font-bold text-amber-400">
                        {file.filename}
                      </div>
                      <div
                        className={`text-xs mt-1 ${
                          selectedCodeIndex === idx ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {file.description}
                      </div>
                    </button>
                  ))}
                </div>
                <div className="lg:col-span-8 bg-[#0B1528] text-slate-100 p-6 overflow-x-auto max-h-[580px]">
                  <pre className="text-xs font-mono-num leading-relaxed">
                    <code>{currentCodeArtifact.code}</code>
                  </pre>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
