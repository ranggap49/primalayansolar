import React, { useEffect, useState } from 'react';
import {
  Sliders,
  Code2,
  Menu,
  X,
  Globe,
  Sun,
  Moon
} from 'lucide-react';
import { INITIAL_CMS_STATE, PRIMA_LOGO_IMG } from './data/initialData';
import { AppCmsState, CustomerLead, PublicPageRoute } from './types/solar';
import { AdminCmsDashboard } from './components/AdminCmsDashboard';
import { HomePage } from './components/pages/HomePage';
import { AboutUsPage } from './components/pages/AboutUsPage';
import { OurServicePage } from './components/pages/OurServicePage';
import { ActivityPage } from './components/pages/ActivityPage';
import { VideoPage } from './components/pages/VideoPage';
import { BrochurePage } from './components/pages/BrochurePage';
import { ContactUsPage } from './components/pages/ContactUsPage';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { getCopyEnText } from './utils/siteCopyHelper';
import { mergeMissingSeedFaqs, migrateLegacyCmsState } from './utils/contactBranchHelper';

const STORAGE_KEY = 'prima_solar_energi_cms_v8';
const LEGACY_STORAGE_KEY = 'prima_solar_energi_cms_v7';

function AppShell() {
  const { lang, setLang, t, tr } = useLanguage();
  const { isDark, toggleTheme } = useTheme();

  const [cmsState, setCmsState] = useState<AppCmsState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (saved) {
        const rawParsed = JSON.parse(saved) as Partial<AppCmsState>;
        const parsed = migrateLegacyCmsState(rawParsed);
        if (parsed.activities && parsed.videos && parsed.brochures) {
          return {
            ...INITIAL_CMS_STATE,
            ...parsed,
            siteSettings: {
              ...INITIAL_CMS_STATE.siteSettings,
              ...(parsed.siteSettings || {})
            },
            branding: {
              ...INITIAL_CMS_STATE.branding,
              ...(parsed.branding || {})
            },
            brandPartners:
              parsed.brandPartners && parsed.brandPartners.length > 0
                ? parsed.brandPartners
                : INITIAL_CMS_STATE.brandPartners,
            navigationMenu:
              parsed.navigationMenu && parsed.navigationMenu.length > 0
                ? parsed.navigationMenu
                : INITIAL_CMS_STATE.navigationMenu,
            footerConfig: {
              ...INITIAL_CMS_STATE.footerConfig,
              ...(parsed.footerConfig || {})
            },
            pageContent: {
              ...INITIAL_CMS_STATE.pageContent,
              ...(parsed.pageContent || {})
            },
            siteCopy: {
              ...INITIAL_CMS_STATE.siteCopy,
              ...(parsed.siteCopy || {})
            },
            siteCopyEn: {
              ...INITIAL_CMS_STATE.siteCopyEn,
              ...(parsed.siteCopyEn || {})
            },
            testimonials:
              parsed.testimonials && parsed.testimonials.length > 0
                ? parsed.testimonials
                : INITIAL_CMS_STATE.testimonials,
            faqs: mergeMissingSeedFaqs(parsed.faqs, INITIAL_CMS_STATE.faqs)
          };
        }
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_CMS_STATE;
  });

  const [viewMode, setViewMode] = useState<'public' | 'admin'>('public');
  const [activePage, setActivePage] = useState<PublicPageRoute>('beranda');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const visibleNavItems = (cmsState.navigationMenu || INITIAL_CMS_STATE.navigationMenu).filter(
    (item) => item.visible
  );

  // Sync changes to localStorage and update document title per active page & language
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cmsState));
    } catch {
      // ignore storage errors
    }
    const activeMenu = (cmsState.navigationMenu || INITIAL_CMS_STATE.navigationMenu).find(
      (m) => m.id === activePage
    );
    const pageLabel = activeMenu ? (lang === 'en' ? activeMenu.labelEn : activeMenu.labelId) : '';
    const pagePrefix = pageLabel ? `${pageLabel} — ` : '';
    document.title = `${pagePrefix}${cmsState.seoConfig.metaTitle}`;
  }, [cmsState, activePage, lang]);

  const handleNavigatePage = (page: PublicPageRoute) => {
    setViewMode('public');
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddLead = (
    newLeadData: Omit<CustomerLead, 'id' | 'createdAt' | 'status'>
  ) => {
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(
      now.getMonth() + 1
    ).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(
      now.getHours()
    ).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const createdLead: CustomerLead = {
      ...newLeadData,
      id: `lead-${Date.now()}`,
      status: 'Baru',
      source: newLeadData.source || (activePage === 'kontak-kami' ? 'Form Kontak Kami' : 'Kalkulator ROI Beranda'),
      followUpLogs: newLeadData.followUpLogs || [],
      createdAt: formattedDate
    };

    setCmsState((prev) => ({
      ...prev,
      leads: [createdLead, ...prev.leads]
    }));
  };

  // Dynamic Schema.org JSON-LD for SEO & GEO AI Engines
  const structuredDataJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: cmsState.siteSettings.companyName,
        legalName: cmsState.siteSettings.legalEntity,
        url: cmsState.seoConfig.canonicalDomain,
        description: cmsState.seoConfig.geoAiCitationText,
        address: {
          '@type': 'PostalAddress',
          streetAddress: cmsState.siteSettings.address,
          addressLocality: 'Jakarta Utara',
          addressRegion: 'DKI Jakarta',
          postalCode: '14430',
          addressCountry: 'ID'
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: cmsState.siteSettings.phone,
          contactType: 'customer service',
          areaServed: 'ID',
          availableLanguage: ['Indonesian', 'English']
        }
      },
      {
        '@type': 'FAQPage',
        mainEntity: cmsState.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer
          }
        }))
      },
      {
        '@type': 'Service',
        serviceType: 'EPC PLTS, Jasa Instalasi PLTS & Solar Energy Solution Indonesia',
        provider: {
          '@type': 'Organization',
          name: cmsState.siteSettings.companyName
        },
        areaServed: 'Indonesia',
        description:
          'Vendor PLTS Indonesia & Kontraktor PLTS untuk pabrik, kawasan industri, gedung perkantoran, mall, hotel, rumah sakit, instansi pemerintah, sekolah, dan PLTS atap rumah.'
      },
      ...cmsState.articles.map((art) => ({
        '@type': 'Article',
        headline: art.title,
        description: art.excerpt,
        author: {
          '@type': 'Organization',
          name: art.author
        },
        datePublished: art.publishedDate
      }))
    ]
  };

  if (viewMode === 'admin') {
    return (
      <AdminCmsDashboard
        cmsState={cmsState}
        onUpdateState={setCmsState}
        onResetDefault={() => setCmsState(INITIAL_CMS_STATE)}
        onBackToPublicSite={() => setViewMode('public')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#070D1A] text-[#0F172A] dark:text-slate-100 transition-colors duration-200">
      {/* Inject Dynamic Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataJson) }}
      />

      {/* TOP NAVIGATION BAR WITH EXACT 7 MENUS + BILINGUAL (ID | EN) + DARK MODE TOGGLE */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0B1528]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 py-3 transition-colors duration-200">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
          {/* Zone 1: Official Prima Solar Energy Brand Logo */}
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              handleNavigatePage('beranda');
            }}
            className="flex items-center shrink-0 dark:bg-white/95 dark:px-2.5 dark:py-1 dark:rounded-xl transition-all"
            aria-label="Prima Solar Energi - Home"
          >
            <img
              src={cmsState.branding?.logoUrl || PRIMA_LOGO_IMG}
              alt={cmsState.branding?.logoAlt || cmsState.siteSettings.companyName}
              className="h-10 sm:h-12 md:h-14 w-auto object-contain"
            />
          </a>

          {/* Zone 2: Dynamic CMS-Controlled Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-1 text-xs xl:text-sm font-semibold text-slate-600 dark:text-slate-300"
            aria-label={t('Navigasi Utama Website', 'Main Website Navigation')}
          >
            {visibleNavItems.map((item) => {
              const isCurrent = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigatePage(item.id);
                  }}
                  className={`px-3 py-2 rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                    isCurrent
                      ? 'bg-[#0B1528] dark:bg-amber-500 text-amber-400 dark:text-slate-950 font-bold shadow-xs'
                      : 'hover:text-amber-600 dark:hover:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                  }`}
                >
                  {lang === 'en' ? item.labelEn : item.labelId}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme Toggle + Bilingual Toggle (ID | EN) + Admin CMS + Action CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Global Light / Dark Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              data-testid="theme-toggle"
              aria-pressed={isDark}
              aria-label={
                isDark
                  ? t('Aktifkan Mode Terang (Light Mode)', 'Switch to Light Mode')
                  : t('Aktifkan Mode Gelap (Dark Mode)', 'Switch to Dark Mode')
              }
              title={
                isDark
                  ? t('Beralih ke Mode Terang', 'Switch to Light Mode')
                  : t('Beralih ke Mode Gelap', 'Switch to Dark Mode')
              }
              className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-amber-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              {isDark ? <Sun className="w-4 h-4 shrink-0" /> : <Moon className="w-4 h-4 shrink-0" />}
              <span className="hidden xl:inline text-xs font-bold text-slate-700 dark:text-slate-200">
                {isDark ? t('Terang', 'Light') : t('Gelap', 'Dark')}
              </span>
            </button>

            {/* Bilingual Language Switcher (ID | EN) */}
            <div
              className="inline-flex items-center bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-0.5"
              role="group"
              aria-label={t('Pilih Bahasa (Indonesia / English)', 'Select Language (Indonesian / English)')}
            >
              <Globe className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 ml-2 mr-1 hidden sm:inline" />
              <button
                type="button"
                onClick={() => setLang('id')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  lang === 'id'
                    ? 'bg-[#0B1528] dark:bg-amber-500 text-amber-400 dark:text-slate-950 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="Bahasa Indonesia"
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#0B1528] dark:bg-amber-500 text-amber-400 dark:text-slate-950 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="English"
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setViewMode('admin')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-900 border border-transparent dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>Admin CMS</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavigatePage('kontak-kami')}
              className="hidden sm:inline-flex px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-950 bg-amber-500 rounded-xl hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              {lang === 'en'
                ? cmsState.branding?.ctaButtonLabelEn || 'Free Solar Quote'
                : cmsState.branding?.ctaButtonLabelId || 'Konsultasi PLTS'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={t('Buka Menu Navigasi', 'Toggle Navigation Menu')}
              className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Multi-Page Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Navigasi Mobile"
            className="lg:hidden mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-2"
          >
            {visibleNavItems.map((item) => {
              const isCurrent = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigatePage(item.id)}
                  className={`px-3.5 py-2.5 rounded-xl text-left text-xs font-bold transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#0B1528] dark:bg-amber-500 text-amber-400 dark:text-slate-950'
                      : 'bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {lang === 'en' ? item.labelEn : item.labelId}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavigatePage('kontak-kami')}
              className="col-span-2 px-3.5 py-2.5 rounded-xl text-center text-xs font-bold text-slate-950 bg-amber-500 hover:bg-amber-400 transition-colors cursor-pointer shadow-xs"
            >
              {lang === 'en'
                ? cmsState.branding?.ctaButtonLabelEn || 'Free Solar Quote'
                : cmsState.branding?.ctaButtonLabelId || 'Konsultasi PLTS Gratis'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setViewMode('admin');
              }}
              className="col-span-2 px-3.5 py-2.5 rounded-xl text-center text-xs font-bold bg-amber-500/20 text-amber-900 dark:text-amber-300 border border-amber-400/70 cursor-pointer"
            >
              {t('Buka Admin CMS & Export PHP/MySQL', 'Open Admin CMS & Export PHP/MySQL')}
            </button>
          </nav>
        )}
      </header>

      {/* ACTIVE DEDICATED PAGE VIEW */}
      <main className="flex-1" data-testid={`page-view-${activePage}`}>
        {activePage === 'beranda' && (
          <HomePage
            cmsState={cmsState}
            onNavigate={handleNavigatePage}
            onOpenAdmin={() => setViewMode('admin')}
            onSubmitLead={handleAddLead}
          />
        )}

        {activePage === 'tentang-kami' && (
          <AboutUsPage cmsState={cmsState} onNavigate={handleNavigatePage} />
        )}

        {activePage === 'pelayanan-kami' && (
          <OurServicePage cmsState={cmsState} onNavigate={handleNavigatePage} />
        )}

        {activePage === 'kegiatan' && (
          <ActivityPage cmsState={cmsState} onNavigate={handleNavigatePage} />
        )}

        {activePage === 'video' && (
          <VideoPage cmsState={cmsState} onNavigate={handleNavigatePage} />
        )}

        {activePage === 'brosur' && (
          <BrochurePage cmsState={cmsState} onNavigate={handleNavigatePage} />
        )}

        {activePage === 'kontak-kami' && (
          <ContactUsPage
            cmsState={cmsState}
            onNavigate={handleNavigatePage}
            onSubmitLead={handleAddLead}
          />
        )}
      </main>

      {/* FOOTER WITH COMPLETE CMS-CONTROLLED BRAND TEXT, NAVIGATION & HEAD OFFICE */}
      <footer className="bg-[#0B1528] text-slate-300 border-t border-slate-800 py-14 px-6" data-testid="site-footer">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-800">
          <div className="md:col-span-5 space-y-3.5">
            <a
              href="#beranda"
              onClick={(e) => {
                e.preventDefault();
                handleNavigatePage('beranda');
              }}
              data-testid="footer-brand-oval-logo"
              className="inline-flex items-center justify-center bg-white/95 hover:bg-white px-7 py-2.5 rounded-full shadow-md ring-1 ring-white/25 transition-all"
              aria-label={cmsState.siteSettings.companyName}
            >
              <img
                src={cmsState.branding?.logoUrl || PRIMA_LOGO_IMG}
                alt={cmsState.branding?.logoAlt || cmsState.siteSettings.companyName}
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </a>
            <div className="text-sm sm:text-base font-extrabold tracking-tight text-white">
              {cmsState.footerConfig?.brandHeadingMain || 'PRIMA'}{' '}
              <span className="text-amber-400">
                {cmsState.footerConfig?.brandHeadingAccent || 'SOLAR ENERGI'}
              </span>
            </div>
            <div className="text-xs font-semibold text-amber-400">
              {lang === 'en'
                ? getCopyEnText(cmsState.siteCopyEn, 'footer.operatedBy')
                : cmsState.footerConfig?.operatedByText ||
                  `Dioperasikan oleh ${cmsState.siteSettings.legalEntity} · Berdiri Sejak 2008`}
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              {lang === 'en'
                ? getCopyEnText(cmsState.siteCopyEn, 'footer.description')
                : cmsState.footerConfig?.descriptionText ||
                  `${cmsState.siteSettings.tagline}. Bersertifikasi ISO 9001:2015 dengan dukungan 263 authorized service point dan 14 cabang resmi di seluruh Indonesia.`}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs sm:text-sm">
            <div className="font-bold text-white">
              {t('Menu Halaman Website', 'Website Navigation')}
            </div>
            <ul className="space-y-2 text-slate-400">
              {visibleNavItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavigatePage(item.id)}
                    className={`hover:text-amber-400 transition-colors cursor-pointer ${
                      activePage === item.id ? 'text-amber-400 font-bold' : ''
                    }`}
                  >
                    {lang === 'en' ? item.labelEn : item.labelId} ({item.originalPath})
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-xs sm:text-sm">
            <div className="font-bold text-white">
              {t('Kantor Pusat & Akses CMS', 'Head Office & CMS Access')}
            </div>
            <p className="text-slate-400 leading-relaxed">
              {cmsState.siteSettings.address}
            </p>
            <div className="font-mono-num text-white font-semibold space-y-1">
              <div>
                {t('Telp:', 'Phone:')} {cmsState.siteSettings.phone} · WA:{' '}
                {cmsState.siteSettings.whatsapp}
              </div>
              <div className="text-amber-300">{cmsState.siteSettings.email}</div>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setViewMode('admin')}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer"
              >
                <Code2 className="w-4 h-4" />
                <span>
                  {t(
                    'Buka Admin CMS & Export Kode PHP + MySQL',
                    'Open Admin CMS & Export PHP + MySQL Code'
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            {lang === 'en'
              ? getCopyEnText(cmsState.siteCopyEn, 'footer.copyright')
              : cmsState.footerConfig?.copyrightText ||
                `© ${new Date().getFullYear()} ${cmsState.siteSettings.companyName} — ${cmsState.siteSettings.legalEntity}. All rights reserved.`}
          </div>
          <div>
            {lang === 'en'
              ? getCopyEnText(cmsState.siteCopyEn, 'footer.certification')
              : cmsState.footerConfig?.bottomCertificationText ||
                `${cmsState.siteSettings.isoCertification} · SEO & GEO Multi-Bahasa (ID/EN) Siap Pakai`}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppShell />
      </LanguageProvider>
    </ThemeProvider>
  );
}
