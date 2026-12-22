import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppLanguage } from '../types/solar';
import { EXTRA_EN_STRINGS } from '../data/englishContentTranslations';

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
  t: <T = string>(idVal: T, enVal: T) => T;
  tr: (text: string) => string;
}

const LANG_STORAGE_KEY = 'prima_solar_lang_v1';

// Dictionary of default CMS strings (ID -> EN) so CMS-driven content also translates seamlessly
const CMS_TRANSLATIONS: Record<string, string> = {
  // Hero & Site Settings
  'Vendor & EPC PLTS Indonesia — Solusi Pembangkit Listrik Tenaga Surya untuk Industri & Rumah':
    'Indonesia Solar EPC & PV Vendor — Industrial, Commercial & Residential Solar Solutions',
  'Perusahaan PLTS Indonesia bagian dari PT. Primalayan Citra Mandiri (Sejak 2008, ISO 9001:2015, 263 Authorized Service Point). Jasa instalasi PLTS & panel surya atap pabrik, gedung komersial, dan rumah dengan ROI terukur dan garansi hingga 25 tahun.':
    'Leading renewable energy company Indonesia under PT. Primalayan Citra Mandiri (Since 2008, ISO 9001:2015, 263 Authorized Service Points). Turnkey commercial solar installation, industrial solar system & home PV backed by a 25-year warranty.',
  'Vendor PLTS Indonesia & Jasa EPC PLTS Industri, Komersial, dan Residensial — Solusi Sistem PLTS Hybrid, On-Grid & Off-Grid':
    'Renewable Energy Company Indonesia & Solar Energy Solution Indonesia — Hybrid, On-Grid & Off-Grid Solar PV',
  'Prima Solar Energi — Ubah Sinar Matahari Menjadi Penghematan Listrik Hingga 70%':
    'Prima Solar Energi — Transform Sunlight into Electricity Savings up to 70%',
  'Bagian dari PT. Primalayan Citra Mandiri (Berdiri sejak 2008, Bersertifikasi ISO 9001:2015 dengan 263 Authorized Service Point di seluruh Indonesia). Kami menghadirkan instalasi PLTS Atap Grade A / Tier-1 bergaransi hingga 25 tahun.':
    'Part of PT. Primalayan Citra Mandiri (Established in 2008, ISO 9001:2015 Certified with 263 Authorized Service Points across Indonesia). We deliver Grade A / Tier-1 Rooftop Solar PV installations backed by up to 25 years warranty.',
  'Prima Solar Energi by Primalayan Citra Mandiri — Solusi PLTS Hybrid, On-Grid & Off-Grid':
    'Prima Solar Energi by Primalayan Citra Mandiri — Hybrid, On-Grid & Off-Grid Solar PV Solutions',
  'Berdiri sejak tahun 2008 sebagai perusahaan after sales service resmi untuk Canon, Lenovo, Asus, dan MSI. Kini PT. Primalayan Citra Mandiri menjadi Vendor PLTS Indonesia & Perusahaan PLTS Indonesia tepercaya (Prima Solar Energi) yang melayani jasa instalasi PLTS atap pabrik, kawasan industri, gedung perkantoran, hotel, rumah sakit, sekolah, instansi pemerintah, hingga PLTS atap rumah di seluruh Indonesia.':
    'Established in 2008 as an official after-sales service partner for Canon, Lenovo, Asus, and MSI. Today PT. Primalayan Citra Mandiri is a trusted renewable energy company Indonesia delivering industrial solar systems, commercial solar installations, and residential rooftop PV nationwide.',
  'Berdiri sejak tahun 2008 sebagai perusahaan after sales service resmi untuk berbagai produk elektronik terkemuka seperti Canon, Lenovo, Asus, MSI, dan berbagai brand global lainnya. Saat ini PT. Primalayan Citra Mandiri mengembangkan lini bisnis Prima Solar Energi yang memasarkan dan menginstalasi sistem Pembangkit Listrik Tenaga Surya (PLTS) untuk kebutuhan rumah tangga, perkantoran, komersial, hingga industri di seluruh Indonesia.':
    'Established in 2008 as an official after-sales service company for leading global electronics brands including Canon, Lenovo, Asus, MSI, and more. Today, PT. Primalayan Citra Mandiri operates Prima Solar Energi—marketing and installing Solar Power Systems (PLTS) for residential, office, commercial, and industrial needs across Indonesia.',
  'ISO 9001:2015 Certified · 263 Authorized Service Point Nasional':
    'ISO 9001:2015 Certified · 263 Nationwide Authorized Service Points',

  // Services
  'PLTS Atap On-Grid (Grid-Tied) — Rumah, Kantor & Pabrik':
    'On-Grid Rooftop Solar PV — Homes, Offices & Factories',
  'PLTS Atap On-Grid (Grid-Tied)': 'On-Grid Rooftop Solar PV (Grid-Tied)',
  'Hemat Tagihan Listrik Bulanan Siang Hari Tanpa Biaya Baterai':
    'Save Daytime Monthly Electricity Bills Without Battery Costs',
  'Penghematan 40% – 70% / Bulan': '40% – 70% Monthly Bill Savings',
  'Sistem PLTS On-Grid bekerja paralel dengan jaringan listrik PLN. Ideal untuk instalasi solar panel rumah, PLTS atap rumah, PLTS untuk gedung perkantoran, solar panel untuk mall, PLTS untuk hotel, dan PLTS untuk rumah sakit agar beban listrik siang hari langsung disuplai panel surya Tier-1.':
    'On-Grid Solar PV runs in parallel with the utility grid—ideal for residential homes, office buildings, shopping malls, hotels, and hospitals to power daytime loads directly with Tier-1 panels.',
  'PLTS Hybrid + Smart Battery (BESS)': 'Hybrid Solar PV + Smart Battery (BESS)',
  'Hemat Listrik Siang-Malam & Bebas Padam Saat PLN Mati Lampu':
    'Day-and-Night Savings + Zero Blackout Backup Power',
  'Kemandirian Energi 85% + Backup 24 Jam': '85% Energy Independence + 24/7 Backup',
  'PLTS Off-Grid Mandiri (Stand-Alone)': 'Standalone Off-Grid Solar Power Plant',
  'EPC PLTS Indonesia — PLTS untuk Industri & Atap Pabrik':
    'Industrial Solar System & Factory Rooftop EPC Indonesia',
  'Industrial Solar System, Renewable Energy untuk Manufaktur & ESG Energy Solutions':
    'Industrial Solar System, Manufacturing Renewable Energy & ESG Energy Solutions',

  // Portfolio Projects
  'Instalasi PLTS Atap Gedung Komersial & Perkantoran Jakarta':
    'Commercial & Office Building Rooftop Solar PV Installation – Jakarta',
  'Pemasangan sistem PLTS On-Grid di atas atap gedung operasional Jakarta untuk memangkas beban listrik AC chiller dan perkantoran siang hari.':
    'On-Grid rooftop solar PV installation on a Jakarta corporate building to slash daytime HVAC chiller and office electrical loads.',
  'Fasilitas Gudang & Manufaktur Industri Cikarang – Bekasi':
    'Industrial Warehouse & Manufacturing Facility – Cikarang, Bekasi',
  'Instalasi 782 modul panel surya Grade A lengkap dengan kabel khusus PLTS dan proteksi kelistrikan penuh untuk efisiensi biaya pabrik.':
    'Installation of 782 Grade A solar modules complete with dedicated XLPO solar cables and full electrical surge protection for factory cost efficiency.',
  'Residensial & Villa Eksekutif PLTS Hybrid Off-Grid Bali':
    'Executive Villa & Residence Hybrid Solar PV – Bali',
  'Sistem PLTS Hybrid dengan cadangan baterai pintar yang menjamin suplai listrik 24 jam bebas padam sekaligus menghemat tagihan bulanan.':
    'Hybrid Solar PV system with smart lithium battery backup ensuring 24/7 uninterrupted power supply while slashing monthly electricity bills.',
  'Hunian Modern Fatmawati & Smart Home Monitoring':
    'Modern Residence Fatmawati & Smart Home Solar Monitoring',
  'Instalasi rapi menggunakan kabel khusus PLTS dan alat pengaman kelistrikan lengkap, dipantau secara real-time melalui smartphone pemilik rumah.':
    'Clean architectural installation using dedicated solar cables and multi-layer electrical protection, monitored in real time via the homeowner’s smartphone.',

  // Client types
  Residensial: 'Residential',
  Komersial: 'Commercial',
  Industri: 'Industrial',
  ...EXTRA_EN_STRINGS
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'id',
  setLang: () => {},
  t: (idVal) => idVal,
  tr: (text) => text
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<AppLanguage>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'id') {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'id';
  });

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
      document.documentElement.lang = lang;
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const setLang = (newLang: AppLanguage) => {
    setLangState(newLang);
  };

  const t = <T = string,>(idVal: T, enVal: T): T => {
    return lang === 'en' ? enVal : idVal;
  };

  const tr = (text: string): string => {
    if (lang === 'id') return text;
    return CMS_TRANSLATIONS[text] || text;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tr }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
