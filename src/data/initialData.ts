import { AppCmsState } from '../types/solar';
import { buildDefaultSiteCopy, buildDefaultSiteCopyEn } from '../utils/siteCopyHelper';
import heroSolarVillaUrl from '../assets/images/hero_solar_villa_1794135263581.jpg';
import projectIndustrialUrl from '../assets/images/project_industrial_rooftop_1794135265630.jpg';
import projectCommercialUrl from '../assets/images/project_commercial_office_1794135267353.jpg';
import hardwareInverterUrl from '../assets/images/hardware_hybrid_inverter_1794135266423.jpg';
import primaLogoUrl from '../assets/images/logo_prima_solar.png';
import {
  DEFAULT_BRAND_PARTNERS,
  DEFAULT_CENTRAL_WHATSAPP_DIGITS,
  DEFAULT_CENTRAL_WHATSAPP_DISPLAY
} from '../utils/contactBranchHelper';

export const HERO_SOLAR_VILLA_IMG = heroSolarVillaUrl;
export const PROJECT_INDUSTRIAL_IMG = projectIndustrialUrl;
export const PROJECT_COMMERCIAL_IMG = projectCommercialUrl;
export const HARDWARE_INVERTER_IMG = hardwareInverterUrl;
export const PRIMA_LOGO_IMG = primaLogoUrl;

export const INITIAL_CMS_STATE: AppCmsState = {
  siteSettings: {
    companyName: 'Prima Solar Energi',
    legalEntity: 'PT. Primalayan Citra Mandiri',
    tagline:
      'Vendor PLTS Indonesia & Jasa EPC PLTS Industri, Komersial, dan Residensial — Solusi Sistem PLTS Hybrid, On-Grid & Off-Grid',
    heroTitle:
      'Vendor & EPC PLTS Indonesia — Solusi Pembangkit Listrik Tenaga Surya untuk Industri & Rumah',
    heroSubtitle:
      'Perusahaan PLTS Indonesia bagian dari PT. Primalayan Citra Mandiri (Sejak 2008, ISO 9001:2015, 263 Authorized Service Point). Jasa instalasi PLTS & panel surya atap pabrik, gedung komersial, dan rumah dengan ROI terukur dan garansi hingga 25 tahun.',
    heroCtaPrimary: 'Simulasi Keuntungan & ROI',
    heroCtaSecondary: 'Hubungi Kantor Cabang',
    address: 'Ruko Grand Boutique Center Blok B No. 3-4, Jln. Mangga Dua Raya, Jakarta Utara 14430',
    phone: '021-26648999',
    whatsapp: DEFAULT_CENTRAL_WHATSAPP_DISPLAY,
    email: 'primasolarenergy@datascrip.co.id',
    operatingHours: 'Senin – Jumat: 08.00 – 17.00 WIB | Sabtu: 08.30 – 14.00 WIB',
    aesiMemberCode: 'Kontraktor PLTS & Jasa EPC PLTS Indonesia Resmi (Anggota AESI)',
    isoCertification: 'ISO 9001:2015 Certified · 263 Authorized Service Point Nasional',
    aboutHistory:
      'Berdiri sejak tahun 2008 sebagai perusahaan after sales service resmi untuk Canon, Lenovo, Asus, dan MSI. Kini PT. Primalayan Citra Mandiri menjadi Vendor PLTS Indonesia & Perusahaan PLTS Indonesia tepercaya (Prima Solar Energi) yang melayani jasa instalasi PLTS atap pabrik, kawasan industri, gedung perkantoran, hotel, rumah sakit, sekolah, instansi pemerintah, hingga PLTS atap rumah di seluruh Indonesia.',
    servicePointsCount: 263,
    yearsExperience: 18
  },
  branding: {
    logoUrl: primaLogoUrl,
    logoAlt: 'Prima Solar Energi — PT. Primalayan Citra Mandiri',
    ctaButtonLabelId: 'Konsultasi PLTS',
    ctaButtonLabelEn: 'Free Solar Quote'
  },
  brandPartners: DEFAULT_BRAND_PARTNERS,
  navigationMenu: [
    { id: 'beranda', labelId: 'Beranda', labelEn: 'Home', originalPath: '/home/', visible: true },
    { id: 'tentang-kami', labelId: 'Tentang Kami', labelEn: 'About Us', originalPath: '/about-us/', visible: true },
    { id: 'pelayanan-kami', labelId: 'Pelayanan Kami', labelEn: 'Our Services', originalPath: '/our-service/', visible: true },
    { id: 'kegiatan', labelId: 'Kegiatan', labelEn: 'Activities', originalPath: '/activity/', visible: true },
    { id: 'video', labelId: 'Video', labelEn: 'Videos', originalPath: '/video/', visible: true },
    { id: 'brosur', labelId: 'Brosur', labelEn: 'Brochures', originalPath: '/brochure/', visible: true },
    { id: 'kontak-kami', labelId: 'Kontak Kami', labelEn: 'Contact Us', originalPath: '/contact-us/', visible: true }
  ],
  footerConfig: {
    brandHeadingMain: 'PRIMA',
    brandHeadingAccent: 'SOLAR ENERGI',
    operatedByText: 'Dioperasikan oleh PT. Primalayan Citra Mandiri · Berdiri Sejak 2008',
    descriptionText:
      'Vendor PLTS Indonesia & Jasa EPC PLTS Industri, Komersial, dan Residensial — Solusi Sistem PLTS Hybrid, On-Grid & Off-Grid. Bersertifikasi ISO 9001:2015 dengan dukungan 263 authorized service point dan 14 cabang resmi di seluruh Indonesia.',
    copyrightText: '© 2026 Prima Solar Energi — PT. Primalayan Citra Mandiri. All rights reserved.',
    bottomCertificationText: 'ISO 9001:2015 Certified · 263 Authorized Service Point Nasional · SEO & GEO Multi-Bahasa (ID/EN) Siap Pakai'
  },
  pageContent: {
    heroBackgroundImage: heroSolarVillaUrl,
    heroBadgeText: 'Prima Solar Energi by PT. Primalayan Citra Mandiri · Berdiri Sejak 2008 · Sertifikasi ISO 9001:2015',
    aboutHeroImage: projectCommercialUrl,
    servicesHeroImage: hardwareInverterUrl,
    activityHeroImage: projectIndustrialUrl,
    videoHeroImage: heroSolarVillaUrl,
    brochureHeroImage: projectCommercialUrl,
    contactHeroImage: heroSolarVillaUrl,
    portfolioSectionTitle: 'Portofolio Instalasi PLTS Industri, Komersial & Residensial',
    portfolioSectionSubtitle:
      'Rekam jejak nyata Jasa EPC PLTS & Panel Surya Grade A Tier-1 di kawasan industri Jakarta, Jawa Barat, Surabaya, dan Bali.'
  },
  siteCopy: buildDefaultSiteCopy(),
  siteCopyEn: buildDefaultSiteCopyEn(),
  animationConfig: {
    intensity: 'penuh',
    sunRaysEnabled: true,
    particleFlowSpeed: 2,
    autoCycleTime: false,
    defaultHour: 12,
    defaultWeather: 'cerah',
    showRealtimeSavingsTicker: true
  },
  services: [
    {
      id: 'srv-ongrid',
      slug: 'on-grid',
      title: 'PLTS Atap On-Grid (Grid-Tied) — Rumah, Kantor & Pabrik',
      subtitle: 'Hemat Tagihan Listrik Bulanan Siang Hari Tanpa Biaya Baterai',
      efficiencyBadge: 'Penghematan 40% – 70% / Bulan',
      description:
        'Sistem PLTS On-Grid bekerja paralel dengan jaringan listrik PLN. Ideal untuk instalasi solar panel rumah, PLTS atap rumah, PLTS untuk gedung perkantoran, solar panel untuk mall, PLTS untuk hotel, dan PLTS untuk rumah sakit agar beban listrik siang hari langsung disuplai panel surya Tier-1.',
      howItWorks: [
        'Panel Surya Grade A / Tier-1 menangkap foton sinar matahari dari pukul 06.30 hingga 17.30.',
        'Inverter Tier-1 (Garansi 5 Tahun) mengubah arus DC menjadi AC yang sinkron dengan tegangan PLN.',
        'Listrik surya memprioritaskan beban AC chiller, cold storage, mesin produksi, dan penerangan gedung.',
        'Dilengkapi fitur Real-Time Monitoring via Smartphone untuk memantau produksi kWh harian.'
      ],
      idealFor:
        'PLTS rumah daya ≥ 2.200 VA, PLTS untuk gedung perkantoran, solar panel untuk mall, PLTS untuk hotel, PLTS untuk rumah sakit, serta PLTS untuk sekolah & instansi pemerintah.',
      tier1Components: [
        'Panel Surya Grade A / Tier-1 (Masa Pakai +/- 25 Tahun)',
        'Smart Inverter Tier-1 (Garansi 5 Tahun + App Monitoring)',
        'Kabel Khusus DC PLTS XLPO Tahan Cuaca Ekstrem',
        'Alat Pengaman Kelistrikan Lengkap (AC/DC SPD, MCB, Fuse)'
      ],
      warrantyYears: 25,
      startingCapacityKwp: 2.2
    },
    {
      id: 'srv-hybrid',
      slug: 'hybrid',
      title: 'PLTS Hybrid + Smart Battery (BESS)',
      subtitle: 'Hemat Listrik Siang-Malam & Bebas Padam Saat PLN Mati Lampu',
      efficiencyBadge: 'Kemandirian Energi 85% + Backup 24 Jam',
      description:
        'Solusi unggulan Prima Solar Energi untuk PLTS rumah maupun komersial: menggabungkan penghematan tagihan PLN dengan cadangan baterai Lithium LiFePO4. Energi matahari berlebih di siang hari disimpan untuk pemakaian malam atau backup otomatis saat PLN padam.',
      howItWorks: [
        'Siang hari: Sinar matahari menyuplai beban rumah/kantor sekaligus mengisi penuh baterai Lithium LiFePO4.',
        'Malam hari: Baterai menyalurkan listrik bersih yang tersimpan tanpa menyedot daya PLN.',
        'Saat PLN Padam: Hybrid Inverter beralih otomatis (< 10 milidetik) sehingga AC, kulkas, server, dan alat medis tetap menyala.',
        'Dilengkapi proteksi kelistrikan berlapis dan monitoring penuh via smartphone.'
      ],
      idealFor:
        'Solar panel rumah mewah, PLTS untuk rumah sakit & klinik 24 jam, ruang server, hotel butik, serta PLTS untuk instansi pemerintah.',
      tier1Components: [
        'Modul Panel Surya Monocrystalline Grade A Tier-1',
        'Hybrid Bi-Directional Inverter Tier-1 Garansi Resmi',
        'Baterai Lithium LiFePO4 Siklus > 6.000x',
        'Panel Proteksi AC/DC & Kabel Khusus PLTS'
      ],
      warrantyYears: 25,
      startingCapacityKwp: 3.3
    },
    {
      id: 'srv-offgrid',
      slug: 'off-grid',
      title: 'PLTS Off-Grid Mandiri (Stand-Alone)',
      subtitle: 'Pembangkit Listrik 100% Mandiri untuk Area Tanpa Jaringan PLN',
      efficiencyBadge: '100% Mandiri Energi & Gantikan Genset BBM',
      description:
        'Solusi energi terbarukan Indonesia untuk lokasi kepulauan, perkebunan, pertambangan, resort wisata, dan proyek pemerintah terpencil yang 100% mandiri tanpa ketergantungan jaringan PLN maupun BBM solar.',
      howItWorks: [
        'Array panel surya menangkap radiasi matahari maksimal sepanjang hari.',
        'Solar Charge Controller MPPT efisiensi tinggi mengatur pengisian ke Bank Baterai.',
        'Off-Grid Inverter mendistribusikan listrik stabil 220V/380V 50Hz sepanjang 24 jam.',
        'Didukung jaringan 263 titik layanan purna jual PT. Primalayan Citra Mandiri di seluruh nusantara.'
      ],
      idealFor:
        'Perkebunan, area tambang, pulau resor, PLTS untuk sekolah daerah 3T, menara BTS telekomunikasi, dan pompa air tenaga surya.',
      tier1Components: [
        'Panel Surya Grade A Tier-1 High Efficiency',
        'Industrial MPPT Charge Controller & Off-Grid Inverter',
        'Deep-Cycle Lithium Battery Bank',
        'Kabel Khusus PLTS & Sistem Grounding Pengaman Petir'
      ],
      warrantyYears: 25,
      startingCapacityKwp: 5.5
    },
    {
      id: 'srv-industrial',
      slug: 'industrial',
      title: 'EPC PLTS Indonesia — PLTS untuk Industri & Atap Pabrik',
      subtitle: 'Industrial Solar System, Renewable Energy untuk Manufaktur & ESG Energy Solutions',
      efficiencyBadge: 'ROI 3,5 – 4,5 Tahun · Standar ISO 9001:2015',
      description:
        'Layanan jasa EPC PLTS Indonesia dan EPC PLTS resmi terpadu mulai dari survey PLTS, perencanaan PLTS, desain PLTS, hingga instalasi PLTS legal untuk PLTS untuk pabrik, PLTS atap pabrik, PLTS Gudang, solar panel untuk industri, renewable energy untuk manufaktur, solar panel untuk cold storage, dan solar panel untuk warehouse di PLTS atap industri Jakarta, PLTS industri Jawa Barat, hingga kawasan industri nasional.',
      howItWorks: [
        'Konsultasi PLTS & survey PLTS lokasi, audit profil beban kVA/kWh, perencanaan PLTS, desain PLTS, serta simulasi ROI investasi PLTS (termasuk rincian biaya instalasi solar panel 100 kWp s/d 5 MWp).',
        'Pengurusan legalitas PLTS legal resmi, SLO (Sertifikat Laik Operasi), NIDI, serta dokumentasi green building & green building Indonesia untuk laporan ESG.',
        'Eksekusi oleh ahli PLTS & kontraktor PLTS bersertifikat K3 menggunakan komponen mitra solar panel manufacturer Indonesia Tier-1.',
        'Layanan after sales PLTS, maintenance PLTS, dan O&M PLTS jangka panjang melalui 263 jaringan servis nasional PT. Primalayan Citra Mandiri.'
      ],
      idealFor:
        'PLTS untuk kawasan industri (Cikarang, Karawang, Bekasi, Surabaya, Semarang), PLTS Gudang, perusahaan manufaktur, cold storage, warehouse logistik, dan corporate renewable energy.',
      tier1Components: [
        'Tier-1 BloombergNEF PV Modules 550Wp–620Wp',
        'Three-Phase Industrial Smart Inverter + Real-time SCADA',
        'Kabel Khusus PLTS TUV Certified & DC Combiner Box',
        'Sistem Proteksi Kelistrikan Industri Lengkap'
      ],
      warrantyYears: 25,
      startingCapacityKwp: 50
    }
  ],
  projects: [
    {
      id: 'prj-1',
      title: 'Instalasi PLTS Atap Gedung Komersial & Perkantoran Jakarta',
      clientType: 'Komersial',
      city: 'Jakarta',
      capacityKwp: 120,
      systemType: 'On-Grid',
      monthlySavingsIdr: 24800000,
      co2ReducedTonPerYear: 145,
      installedYear: 2025,
      panelBrand: 'Tier-1 Monocrystalline 550Wp (Garansi 25 Thn)',
      inverterBrand: 'Smart Inverter Tier-1 + Live App Monitoring',
      imageUrl: PROJECT_COMMERCIAL_IMG,
      summary: 'Pemasangan sistem PLTS On-Grid di atas atap gedung operasional Jakarta untuk memangkas beban listrik AC chiller dan perkantoran siang hari.'
    },
    {
      id: 'prj-2',
      title: 'Fasilitas Gudang & Manufaktur Industri Cikarang – Bekasi',
      clientType: 'Industri',
      city: 'Bekasi',
      capacityKwp: 450,
      systemType: 'On-Grid',
      monthlySavingsIdr: 82500000,
      co2ReducedTonPerYear: 512,
      installedYear: 2025,
      panelBrand: 'LONGi / Trina Grade A Tier-1 575Wp',
      inverterBrand: 'Sungrow / Huawei Industrial 3-Phase Inverter',
      imageUrl: PROJECT_INDUSTRIAL_IMG,
      summary: 'Instalasi 782 modul panel surya Grade A lengkap dengan kabel khusus PLTS dan proteksi kelistrikan penuh untuk efisiensi biaya pabrik.'
    },
    {
      id: 'prj-3',
      title: 'Residensial & Villa Eksekutif PLTS Hybrid Off-Grid Bali',
      clientType: 'Residensial',
      city: 'Bali',
      capacityKwp: 16.5,
      systemType: 'Hybrid',
      monthlySavingsIdr: 3650000,
      co2ReducedTonPerYear: 21,
      installedYear: 2026,
      panelBrand: 'Grade A Tier-1 Half-Cut Mono 550Wp',
      inverterBrand: 'Hybrid Inverter Tier-1 + Baterai LiFePO4 20kWh',
      imageUrl: HERO_SOLAR_VILLA_IMG,
      summary: 'Sistem PLTS Hybrid dengan cadangan baterai pintar yang menjamin suplai listrik 24 jam bebas padam sekaligus menghemat tagihan bulanan.'
    },
    {
      id: 'prj-4',
      title: 'Hunian Modern Fatmawati & Smart Home Monitoring',
      clientType: 'Residensial',
      city: 'Fatmawati',
      capacityKwp: 11.0,
      systemType: 'Hybrid',
      monthlySavingsIdr: 2350000,
      co2ReducedTonPerYear: 13.8,
      installedYear: 2026,
      panelBrand: 'Grade A Monocrystalline 550Wp',
      inverterBrand: 'Smart Hybrid Inverter Garansi 5 Tahun',
      imageUrl: HARDWARE_INVERTER_IMG,
      summary: 'Instalasi rapi menggunakan kabel khusus PLTS dan alat pengaman kelistrikan lengkap, dipantau secara real-time melalui smartphone pemilik rumah.'
    }
  ],
  activities: [
    {
      id: 'act-1',
      title: 'Instalasi Rangka Mounting & Array Panel Surya Grade A di Atap Gedung',
      category: 'Instalasi Atap',
      location: 'Jakarta Utara',
      date: 'Dokumentasi Lapangan #01',
      capacityKwp: '50 kWp Komersial',
      imageUrl: PROJECT_COMMERCIAL_IMG,
      originalAssetCode: '1652427252.jpg',
      description:
        'Tim teknisi terlatih PT. Primalayan Citra Mandiri melakukan pemasangan rel mounting aluminium anodized dan modul surya Grade A Tier-1 dengan kemiringan presisi agar penyerapan sinar matahari optimal sepanjang tahun.',
      technicalHighlights: [
        'Panel Surya Grade A masa pakai +/- 25 tahun',
        'Struktur mounting tahan angin kencang & anti-karat',
        'Pengerjaan berstandar ISO 9001:2015 без kebocoran atap'
      ]
    },
    {
      id: 'act-2',
      title: 'Perakitan Panel Proteksi Kelistrikan AC/DC & Komisioning Inverter Tier-1',
      category: 'Komisioning Inverter',
      location: 'Surabaya, Jawa Timur',
      date: 'Dokumentasi Lapangan #02',
      capacityKwp: '33 kWp On-Grid',
      imageUrl: HARDWARE_INVERTER_IMG,
      originalAssetCode: '1652427234.jpg',
      description:
        'Pemasangan inverter Tier-1 bergaransi 5 tahun yang dilengkapi alat pengaman kelistrikan memadai (DC/AC Surge Protection Device, MCB, DC Fuse) serta konfigurasi Wi-Fi untuk real-time monitoring via smartphone.',
      technicalHighlights: [
        'Inverter Tier-1 garansi resmi 5 tahun',
        'Alat pengaman kelistrikan lengkap & teruji',
        'Koneksi aplikasi monitoring real-time di HP pelanggan'
      ]
    },
    {
      id: 'act-3',
      title: 'Penarikan Kabel Khusus DC PLTS & Manajemen Jalur Tray Kabel',
      category: 'Instalasi Atap',
      location: 'Bekasi, Jawa Barat',
      date: 'Dokumentasi Lapangan #03',
      capacityKwp: '110 kWp Industri',
      imageUrl: PROJECT_INDUSTRIAL_IMG,
      originalAssetCode: '1652427223.jpg',
      description:
        'Penggunaan kabel khusus untuk PLTS (Solar DC Cable Double Insulated UV-Resistant) di dalam pipa konduit pelindung sehingga awet, tahan panas matahari ekstrem, dan masa pemakaian jauh lebih panjang.',
      technicalHighlights: [
        'Kabel khusus PLTS bersertifikasi TUV',
        'Konektor MC4 IP68 tahan air hujan tropis',
        'Zero voltage drop & keamanan isolasi maksimal'
      ]
    },
    {
      id: 'act-4',
      title: 'Instalasi Sistem PLTS Hybrid + Bank Baterai Hunian Premium',
      category: 'Komisioning Inverter',
      location: 'Fatmawati, Jakarta Selatan',
      date: 'Dokumentasi Lapangan #04',
      capacityKwp: '10 kWp Hybrid Off-Grid',
      imageUrl: HERO_SOLAR_VILLA_IMG,
      originalAssetCode: '1652427211.jpg',
      description:
        'Integrasi sistem PLTS Hybrid dengan penyimpanan baterai untuk hunian residensial. Memastikan suplai listrik rumah tetap menyala otomatis tanpa jeda saat terjadi pemadaman listrik.',
      technicalHighlights: [
        'Backup otomatis saat listrik PLN padam',
        'Penghematan tagihan listrik siang & malam hari',
        'Desain estetis menyatu dengan arsitektur rumah'
      ]
    },
    {
      id: 'act-5',
      title: 'Survei Teknis Atap, Pengukuran Bayangan (Shading) & Audit Kelistrikan',
      category: 'Survei Teknis',
      location: 'Bandung, Jawa Barat',
      date: 'Dokumentasi Lapangan #05',
      capacityKwp: '25 kWp Komersial',
      imageUrl: PROJECT_COMMERCIAL_IMG,
      originalAssetCode: '1652427200.jpg',
      description:
        'Tahap awal sebelum instalasi: tim ahli kami melakukan pengukuran luas atap, orientasi azimut matahari, pemeriksaan kekuatan struktur, dan analisis profil beban harian pelanggan.',
      technicalHighlights: [
        'Simulasi potensi kWh & ROI presisi tinggi',
        'Pengecekan titik sambung panel distribusi MDP/SDP',
        'Konsultasi desain sistem sesuai anggaran pelanggan'
      ]
    },
    {
      id: 'act-6',
      title: 'Pemasangan PLTS Atap Pabrik & Gudang Logistik Skala Besar',
      category: 'Instalasi Atap',
      location: 'Semarang, Jawa Tengah',
      date: 'Dokumentasi Lapangan #06',
      capacityKwp: '250 kWp Industri',
      imageUrl: PROJECT_INDUSTRIAL_IMG,
      originalAssetCode: '1652427189.jpg',
      description:
        'Pemasangan ratusan modul panel surya Grade A di atas atap metal pabrik tanpa mengganggu aktivitas produksi di bawahnya, dikerjakan oleh tim bersertifikat K3.',
      technicalHighlights: [
        'Penurunan suhu ruang bawah atap hingga 3–4°C',
        'Penghematan beban puncak siang hari hingga 65%',
        'Legalitas instalasi resmi & dukungan SLO PLN'
      ]
    },
    {
      id: 'act-7',
      title: 'Pengujian Termal Infrared & Pemeriksaan Kualitas (QC) Modul Surya',
      category: 'Serah Terima & O&M',
      location: 'Denpasar, Bali',
      date: 'Dokumentasi Lapangan #07',
      capacityKwp: '15 kWp Hybrid Villa',
      imageUrl: HERO_SOLAR_VILLA_IMG,
      originalAssetCode: '1652427099.jpg',
      description:
        'Sebelum serah terima proyek, seluruh string panel surya dan titik sambungan diuji menggunakan alat ukur kelistrikan dan kamera termal untuk menjamin performa 100% optimal.',
      technicalHighlights: [
        'Inspeksi bebas hot-spot pada setiap sel surya',
        'Pengujian tegangan Voc & arus hubung singkat Isc',
        'Standar mutu ISO 9001:2015 PT. Primalayan Citra Mandiri'
      ]
    },
    {
      id: 'act-8',
      title: 'Serah Terima Sistem & Pelatihan Aplikasi Monitoring Smartphone ke Klien',
      category: 'Serah Terima & O&M',
      location: 'Medan & Balikpapan',
      date: 'Dokumentasi Lapangan #08',
      capacityKwp: '40 kWp Komersial',
      imageUrl: HARDWARE_INVERTER_IMG,
      originalAssetCode: '1652232518.jpg',
      description:
        'Pendampingan pelanggan dalam memantau produksi energi surya harian, penghematan Rupiah, dan status kesehatan inverter langsung dari layar smartphone serta jaminan layanan 263 service point.',
      technicalHighlights: [
        'Panduan pemantauan live via aplikasi iOS & Android',
        'Jaminan purna jual 263 authorized service point',
        'Jadwal pemeliharaan berkala oleh teknisi cabang lokal'
      ]
    }
  ],
  videos: [
    {
      id: 'vid-1',
      title: 'Save Our Earth, Save Our Life — Transisi Energi Bersih Prima Solar Energi',
      subtitle: 'Video Kampanye Resmi Pemanfaatan Energi Matahari untuk Masa Depan Hijau Indonesia',
      youtubeEmbedUrl: 'https://www.youtube.com/embed/-n0UG3nTESo',
      youtubeId: '-n0UG3nTESo',
      duration: '03:45',
      category: 'Video Unggulan',
      description:
        'Saksikan bagaimana pemanfaatan Pembangkit Listrik Tenaga Surya (PLTS) tidak hanya memangkas tagihan listrik bulanan hingga puluhan juta rupiah, tetapi juga menyelamatkan bumi dari emisi karbon batubara untuk generasi mendatang.',
      keyTakeaways: [
        'Energi matahari di Indonesia melimpah sepanjang tahun (4,5 – 5,1 jam puncak/hari).',
        'Setiap kWp PLTS mengurangi ratusan kilogram emisi gas rumah kaca CO2.',
        'Investasi cerdas yang menggabungkan penghematan finansial dan kelestarian lingkungan.'
      ]
    },
    {
      id: 'vid-2',
      title: 'Profil & Solusi PLTS Prima Solar Energi — PT. Primalayan Citra Mandiri',
      subtitle: 'Keunggulan Spesifikasi Produk Tier-1, Instalasi Resmi & Jaringan 263 Service Point',
      youtubeEmbedUrl: 'https://www.youtube.com/embed/7C6Z4MCzog0',
      youtubeId: '7C6Z4MCzog0',
      duration: '04:12',
      category: 'Profil & Instalasi',
      description:
        'Penjelasan menyeluruh mengenai keunggulan Prima Solar Energi: penggunaan panel surya Grade A/Tier-1 dengan masa pakai +/- 25 tahun, inverter Tier-1 bergaransi 5 tahun dengan real-time smartphone monitoring, kabel khusus PLTS, serta alat pengaman kelistrikan lengkap.',
      keyTakeaways: [
        'Didukung pengalaman PT. Primalayan Citra Mandiri sejak 2008 (ISO 9001:2015).',
        'Jaringan layanan purna jual terluas di 263 titik seluruh Indonesia.',
        'Pilihan sistem lengkap: PLTS On-Grid, Off-Grid, dan Hybrid sesuai kebutuhan pelanggan.'
      ]
    }
  ],
  brochures: [
    {
      id: 'brc-1',
      code: 'BROSUR-1',
      title: 'Brosur 1 — Katalog Paket PLTS Atap Residensial & Hybrid Off-Grid',
      subtitle: 'Panduan Pemilihan Kapasitas kWp, Estimasi Penghematan & Skema Pemasangan Rumah/Kantor',
      type: 'Brosur Visual',
      fileName: 'Brosur-1_Katalog_Paket_PLTS_Prima_Solar_Energi.pdf',
      fileSize: '2.4 MB',
      pagesCount: 4,
      previewImageUrl: HERO_SOLAR_VILLA_IMG,
      highlights: [
        'Daftar paket PLTS mulai dari 2,2 kWp, 3,3 kWp, 5,5 kWp, 10 kWp hingga 20 kWp+',
        'Ilustrasi cara kerja sistem On-Grid, Off-Grid, dan Hybrid dengan baterai',
        'Simulasi penghematan tagihan listrik bulanan dan luas atap yang dibutuhkan',
        'Daftar 14 cabang resmi Prima Solar Energi di seluruh Indonesia'
      ],
      packageSpecs: [
        {
          capacity: 'Paket 3,3 kWp Residensial',
          panels: '6x Panel Surya Grade A Tier-1 550Wp',
          inverter: 'Smart Inverter Tier-1 3kW + App Monitoring',
          estimatedOutput: '± 420 – 480 kWh / Bulan',
          targetBuilding: 'Rumah Daya 3.500 VA – 5.500 VA'
        },
        {
          capacity: 'Paket 5,5 kWp Hybrid Pintar',
          panels: '10x Panel Surya Grade A Tier-1 550Wp',
          inverter: 'Hybrid Inverter 5kW + Baterai LiFePO4 5kWh/10kWh',
          estimatedOutput: '± 700 – 810 kWh / Bulan + Backup Anti-Padam',
          targetBuilding: 'Hunian Eksekutif / Ruko / Klinik'
        },
        {
          capacity: 'Paket 11 kWp Komersial',
          panels: '20x Panel Surya Grade A Tier-1 550Wp',
          inverter: '3-Phase Smart Inverter 10kW Tier-1',
          estimatedOutput: '± 1.450 – 1.620 kWh / Bulan',
          targetBuilding: 'Kantor, Showroom & Bangunan Komersial'
        }
      ]
    },
    {
      id: 'brc-2',
      code: 'BROSUR-2',
      title: 'Brosur 2 — Spesifikasi Komponen Tier-1, Kabel PLTS & Proteksi Kelistrikan',
      subtitle: 'Detail Teknis Material Grade A untuk Keamanan & Masa Pakai +/- 25 Tahun',
      type: 'Brosur Visual',
      fileName: 'Brosur-2_Spesifikasi_Teknis_Tier1_Prima_Solar_Energi.pdf',
      fileSize: '3.1 MB',
      pagesCount: 6,
      previewImageUrl: HARDWARE_INVERTER_IMG,
      highlights: [
        'Spesifikasi Panel Surya Grade A / Tier-1 Monocrystalline (Masa pakai +/- 25 tahun)',
        'Spesifikasi Inverter Tier-1 bergaransi 5 tahun dengan fitur Real-Time Monitoring Smartphone',
        'Standar Kabel Khusus DC PLTS (XLPO TUV) tahan cuaca ekstrem & sinar UV',
        'Rincian Alat Pengaman Kelistrikan (AC/DC SPD Anti-Petir, MCB, Fuse & Grounding)'
      ],
      packageSpecs: [
        {
          capacity: 'Modul Surya Grade A Tier-1',
          panels: 'Efisiensi Sel > 21,5% Half-Cut Monocrystalline',
          inverter: 'Kaca Tempered Anti-Reflective 3.2mm IP68',
          estimatedOutput: 'Garansi Performa Linear +/- 25 Tahun',
          targetBuilding: 'Tahan Beban Angin 2400 Pa & Cuaca Tropis'
        },
        {
          capacity: 'Smart Inverter Tier-1',
          panels: 'Efisiensi Konversi Maksimal hingga 98,6%',
          inverter: 'Garansi Resmi 5 Tahun + Wi-Fi Monitoring App',
          estimatedOutput: 'Proteksi AFCI, Anti-Islanding & IP65/IP66',
          targetBuilding: 'Pemantauan Live via iOS & Android'
        }
      ]
    },
    {
      id: 'brc-3',
      code: 'PDF-UTAMA (1652425247.pdf)',
      title: 'Unduh Brosur Utama — Company Profile & Solusi Lengkap Prima Solar Energi (PDF)',
      subtitle: 'Dokumen Resmi PT. Primalayan Citra Mandiri (ISO 9001:2015 & 263 Service Point)',
      type: 'Dokumen PDF',
      fileName: '1652425247_Brosur_Resmi_Prima_Solar_Energi.pdf',
      fileSize: '4.2 MB',
      pagesCount: 12,
      previewImageUrl: PROJECT_COMMERCIAL_IMG,
      highlights: [
        'Profil lengkap PT. Primalayan Citra Mandiri sejak 2008 & sertifikasi ISO 9001:2015',
        '5 Alasan Utama Memilih Prima Solar Energi (Reputasi, 263 Jaringan Servis, Pengalaman, ISO, Legalitas)',
        'Portofolio brand mitra & dokumentasi proyek instalasi nasional',
        'Daftar lengkap alamat & nomor WhatsApp 14 kantor cabang di Indonesia'
      ],
      packageSpecs: []
    },
    {
      id: 'brc-4',
      code: 'PROPOSAL-PDF (1652425126.pdf)',
      title: 'Unduh Proposal Standar — Simulasi Investasi, ROI & Teknis PLTS (PDF)',
      subtitle: 'Format Proposal Penawaran & Analisis Penghematan Listrik untuk Rumah, Kantor & Pabrik',
      type: 'Proposal Investasi',
      fileName: '1652425126_Proposal_Penawaran_PLTS_Prima_Solar_Energi.pdf',
      fileSize: '3.8 MB',
      pagesCount: 16,
      previewImageUrl: PROJECT_INDUSTRIAL_IMG,
      highlights: [
        'Contoh perhitungan kurva penghematan listrik bulanan dan Payback Period (ROI)',
        'Rincian Bill of Quantities (BoQ) komponen Tier-1 dan tahapan pengerjaan EPC',
        'Skema garansi produk, garansi performa 25 tahun, dan dukungan after-sales',
        'Prosedur survei lokasi gratis & pengurusan legalitas resmi'
      ],
      packageSpecs: []
    }
  ],
  calculatorConfig: {
    plnTariffPerKwh: 1699.53,
    pricePerKwpOnGrid: 13200000,
    pricePerKwpHybrid: 19500000,
    pricePerKwpOffGrid: 22800000,
    panelWattPeak: 550,
    panelAreaSqm: 2.58,
    co2KgPerKwh: 0.85,
    treesPerTonCo2: 45,
    systemEfficiencyRatio: 0.85
  },
  geoBranches: [
    {
      id: 'geo-jkt-hq',
      city: 'Jakarta Utara (Kantor Pusat)',
      province: 'DKI Jakarta',
      slug: 'pasang-panel-surya-jakarta-pusat',
      address: 'Ruko Grand Boutique Center Blok B No. 3-4, Jln. Mangga Dua Raya, Jakarta Utara 14430',
      phone: '021-26648999',
      whatsapp: DEFAULT_CENTRAL_WHATSAPP_DISPLAY,
      whatsappLink: `https://wa.me/${DEFAULT_CENTRAL_WHATSAPP_DIGITS}`,
      peakSunHours: 4.4,
      completedProjectsCount: 145,
      totalInstalledMw: 10.8,
      localSeoTitle: 'Kantor Pusat Prima Solar Energi Jakarta Utara – Kontraktor PLTS Atap Resmi',
      localSeoDescription: 'Kantor pusat PT. Primalayan Citra Mandiri (Prima Solar Energi) di Ruko Grand Boutique Center Mangga Dua Raya Jakarta Utara. Melayani instalasi PLTS On-Grid, Off-Grid & Hybrid.',
      coordinates: { lat: -6.1352, lng: 106.8315 },
      mapPos: { x: 251, y: 261 }
    },
    {
      id: 'geo-bekasi',
      city: 'Bekasi',
      province: 'Jawa Barat',
      slug: 'pasang-panel-surya-bekasi',
      address: 'Cabang Resmi Prima Solar Energi Kota Bekasi & Kawasan Industri Cikarang',
      phone: '+62 896-3755-0525',
      whatsapp: '+62 896-3755-0525',
      whatsappLink: 'https://wa.me/6289637550525',
      peakSunHours: 4.5,
      completedProjectsCount: 96,
      totalInstalledMw: 9.2,
      localSeoTitle: 'Kontraktor PLTS Atap Pabrik & Rumah Bekasi Cikarang – Prima Solar Energi',
      localSeoDescription: 'Solusi instalasi panel surya Tier-1 untuk pabrik kawasan industri Cikarang, Jababeka, MM2100, serta perumahan di Bekasi.',
      coordinates: { lat: -6.2383, lng: 106.9756 },
      mapPos: { x: 260, y: 266 }
    },
    {
      id: 'geo-bandung',
      city: 'Bandung',
      province: 'Jawa Barat',
      slug: 'pasang-panel-surya-bandung',
      address: 'Cabang Resmi Prima Solar Energi Kota Bandung, Jawa Barat',
      phone: '+62 895-7073-05070',
      whatsapp: '+62 895-7073-05070',
      whatsappLink: 'https://wa.me/62895707305070',
      peakSunHours: 4.2,
      completedProjectsCount: 64,
      totalInstalledMw: 4.3,
      localSeoTitle: 'Jasa Pasang Panel Surya Bandung & Jawa Barat – Prima Solar Energi',
      localSeoDescription: 'Instalasi PLTS On-Grid dan Hybrid untuk rumah tinggal, hotel, kampus, dan industri tekstil di Bandung Raya.',
      coordinates: { lat: -6.9175, lng: 107.6191 },
      mapPos: { x: 265, y: 277 }
    },
    {
      id: 'geo-semarang',
      city: 'Semarang',
      province: 'Jawa Tengah',
      slug: 'pasang-panel-surya-semarang',
      address: 'Cabang Resmi Prima Solar Energi Kota Semarang, Jawa Tengah',
      phone: '+62 899-8904-545',
      whatsapp: '+62 899-8904-545',
      whatsappLink: 'https://wa.me/628998904545',
      peakSunHours: 4.6,
      completedProjectsCount: 58,
      totalInstalledMw: 5.6,
      localSeoTitle: 'Kontraktor Panel Surya Semarang & Jawa Tengah – Prima Solar Energi',
      localSeoDescription: 'Layanan EPC PLTS Atap untuk kawasan industri Semarang, Kendal, Solo, dan Yogyakarta dengan garansi resmi PT. Primalayan Citra Mandiri.',
      coordinates: { lat: -6.9667, lng: 110.4167 },
      mapPos: { x: 315, y: 278 }
    },
    {
      id: 'geo-surabaya',
      city: 'Surabaya',
      province: 'Jawa Timur',
      slug: 'pasang-panel-surya-surabaya',
      address: 'Cabang Resmi Prima Solar Energi Kota Surabaya, Jawa Timur',
      phone: '+62 823-3308-6633',
      whatsapp: '+62 823-3308-6633',
      whatsappLink: 'https://wa.me/6282333086633',
      peakSunHours: 4.9,
      completedProjectsCount: 112,
      totalInstalledMw: 9.8,
      localSeoTitle: 'Pasang Panel Surya Surabaya & Jawa Timur – Prima Solar Energi',
      localSeoDescription: 'Maksimalkan potensi radiasi matahari tinggi di Surabaya, Sidoarjo, dan Gresik dengan sistem PLTS Tier-1 Prima Solar Energi.',
      coordinates: { lat: -7.2575, lng: 112.7521 },
      mapPos: { x: 357, y: 283 }
    },
    {
      id: 'geo-bali',
      city: 'Bali',
      province: 'Bali & Nusa Tenggara',
      slug: 'pasang-panel-surya-bali',
      address: 'Cabang Resmi Prima Solar Energi Denpasar, Bali',
      phone: '+62 899-6601-799',
      whatsapp: '+62 899-6601-799',
      whatsappLink: 'https://wa.me/628996601799',
      peakSunHours: 5.1,
      completedProjectsCount: 84,
      totalInstalledMw: 4.2,
      localSeoTitle: 'Pasang Solar Panel Villa, Resort & Hotel di Bali – Prima Solar Energi',
      localSeoDescription: 'Solusi PLTS Hybrid dan On-Grid untuk villa, resort, beach club, dan properti komersial di seluruh Pulau Bali.',
      coordinates: { lat: -8.6705, lng: 115.2126 },
      mapPos: { x: 400, y: 309 }
    },
    {
      id: 'geo-medan',
      city: 'Medan',
      province: 'Sumatera Utara',
      slug: 'pasang-panel-surya-medan',
      address: 'Cabang Resmi Prima Solar Energi Kota Medan, Sumatera Utara',
      phone: '+62 853-6330-0501',
      whatsapp: '+62 853-6330-0501',
      whatsappLink: 'https://wa.me/6285363300501',
      peakSunHours: 4.4,
      completedProjectsCount: 49,
      totalInstalledMw: 4.9,
      localSeoTitle: 'Kontraktor PLTS Medan & Sumatera Utara – Prima Solar Energi',
      localSeoDescription: 'Instalasi PLTS On-Grid, Off-Grid, dan Hybrid untuk rumah, kantor, dan industri pengolahan di Medan dan Sumatera Utara.',
      coordinates: { lat: 3.5952, lng: 98.6722 },
      mapPos: { x: 106, y: 90 }
    },
    {
      id: 'geo-padang',
      city: 'Padang',
      province: 'Sumatera Barat',
      slug: 'pasang-panel-surya-padang',
      address: 'Cabang Resmi Prima Solar Energi Kota Padang, Sumatera Barat',
      phone: '+62 895-0692-2747',
      whatsapp: '+62 895-0692-2747',
      whatsappLink: 'https://wa.me/6289506922747',
      peakSunHours: 4.5,
      completedProjectsCount: 28,
      totalInstalledMw: 2.1,
      localSeoTitle: 'Jasa Instalasi Panel Surya Padang & Sumatera Barat – Prima Solar Energi',
      localSeoDescription: 'Layanan resmi pemasangan PLTS Atap dan sistem cadangan energi surya di Kota Padang dan Sumatera Barat.',
      coordinates: { lat: -0.9471, lng: 100.4172 },
      mapPos: { x: 137, y: 171 }
    },
    {
      id: 'geo-palembang',
      city: 'Palembang',
      province: 'Sumatera Selatan',
      slug: 'pasang-panel-surya-palembang',
      address: 'Cabang Resmi Prima Solar Energi Kota Palembang, Sumatera Selatan',
      phone: '+62 895-0670-6793',
      whatsapp: '+62 895-0670-6793',
      whatsappLink: 'https://wa.me/6289506706793',
      peakSunHours: 4.5,
      completedProjectsCount: 37,
      totalInstalledMw: 3.4,
      localSeoTitle: 'Pasang Panel Surya Palembang & Sumatera Selatan – Prima Solar Energi',
      localSeoDescription: 'Solusi hemat listrik PLTS Atap dan Off-Grid perkebunan di Palembang dan wilayah Sumatera Selatan.',
      coordinates: { lat: -2.9761, lng: 104.7754 },
      mapPos: { x: 215, y: 207 }
    },
    {
      id: 'geo-balikpapan',
      city: 'Balikpapan',
      province: 'Kalimantan Timur (IKN)',
      slug: 'pasang-panel-surya-balikpapan',
      address: 'Cabang Resmi Prima Solar Energi Kota Balikpapan, Kalimantan Timur',
      phone: '+62 895-4192-69666',
      whatsapp: '+62 895-4192-69666',
      whatsappLink: 'https://wa.me/62895419269666',
      peakSunHours: 4.6,
      completedProjectsCount: 44,
      totalInstalledMw: 6.4,
      localSeoTitle: 'Kontraktor PLTS Balikpapan, Samarinda & IKN Kalimantan Timur – Prima Solar Energi',
      localSeoDescription: 'Penyedia sistem PLTS Off-Grid, Hybrid, dan On-Grid untuk operasional pertambangan, komersial, dan kawasan IKN Kalimantan Timur.',
      coordinates: { lat: -1.2379, lng: 116.8529 },
      mapPos: { x: 430, y: 176 }
    },
    {
      id: 'geo-manado',
      city: 'Manado',
      province: 'Sulawesi Utara',
      slug: 'pasang-panel-surya-manado',
      address: 'Cabang Resmi Prima Solar Energi Kota Manado, Sulawesi Utara',
      phone: '+62 895-803956767',
      whatsapp: '+62 895-803956767',
      whatsappLink: 'https://wa.me/62895803956767',
      peakSunHours: 4.8,
      completedProjectsCount: 26,
      totalInstalledMw: 1.9,
      localSeoTitle: 'Pasang Panel Surya Manado & Sulawesi Utara – Prima Solar Energi',
      localSeoDescription: 'Layanan konsultasi, survei, dan instalasi PLTS Atap serta resor kepulauan di Manado dan Sulawesi Utara.',
      coordinates: { lat: 1.4748, lng: 124.8421 },
      mapPos: { x: 572, y: 128 }
    },
    {
      id: 'geo-makassar',
      city: 'Makassar',
      province: 'Sulawesi Selatan',
      slug: 'pasang-panel-surya-makassar',
      address: 'Cabang Resmi Prima Solar Energi Kota Makassar, Sulawesi Selatan',
      phone: '+62 895-6073-38383',
      whatsapp: '+62 895-6073-38383',
      whatsappLink: 'https://wa.me/62895607338383',
      peakSunHours: 4.9,
      completedProjectsCount: 41,
      totalInstalledMw: 3.8,
      localSeoTitle: 'Kontraktor PLTS Atap Makassar & Sulawesi Selatan – Prima Solar Energi',
      localSeoDescription: 'Instalasi panel surya Tier-1 untuk kawasan industri KIMA, gudang, ruko, dan hunian di Makassar.',
      coordinates: { lat: -5.1477, lng: 119.4327 },
      mapPos: { x: 476, y: 246 }
    },
    {
      id: 'geo-kendari',
      city: 'Kendari',
      province: 'Sulawesi Tenggara',
      slug: 'pasang-panel-surya-kendari',
      address: 'Cabang Resmi Prima Solar Energi Kota Kendari, Sulawesi Tenggara',
      phone: '+62 8953-2344-0770',
      whatsapp: '+62 8953-2344-0770',
      whatsappLink: 'https://wa.me/62895323440770',
      peakSunHours: 4.8,
      completedProjectsCount: 22,
      totalInstalledMw: 2.3,
      localSeoTitle: 'Jasa Pasang Panel Surya Kendari & Sulawesi Tenggara – Prima Solar Energi',
      localSeoDescription: 'Solusi PLTS Hybrid dan Off-Grid mandiri untuk rumah, kantor, dan fasilitas industri di Kendari dan Sulawesi Tenggara.',
      coordinates: { lat: -3.9985, lng: 122.5129 },
      mapPos: { x: 530, y: 225 }
    },
    {
      id: 'geo-ambon',
      city: 'Ambon',
      province: 'Maluku',
      slug: 'pasang-panel-surya-ambon',
      address: 'Cabang Resmi Prima Solar Energi Kota Ambon, Maluku',
      phone: '+62 8953-1218-925',
      whatsapp: '+62 8953-1218-925',
      whatsappLink: 'https://wa.me/6289531218925',
      peakSunHours: 5.0,
      completedProjectsCount: 19,
      totalInstalledMw: 1.6,
      localSeoTitle: 'Instalasi PLTS Off-Grid & Hybrid Ambon Maluku – Prima Solar Energi',
      localSeoDescription: 'Pembangkit listrik tenaga surya mandiri untuk wilayah kepulauan Maluku dan Kota Ambon dengan dukungan teknisi resmi.',
      coordinates: { lat: -3.6954, lng: 128.1814 },
      mapPos: { x: 631, y: 220 }
    }
  ],
  articles: [
    {
      id: 'art-1',
      title: 'Panduan Lengkap PLTS untuk Industri: Strategi EPC, Kapasitas & Efisiensi Manufaktur',
      slug: 'panduan-lengkap-plts-untuk-industri',
      category: 'Teknologi Tier-1',
      publishedDate: '12 Oktober 2026',
      readTimeMinutes: 7,
      author: 'Tim Engineering EPC PT. Primalayan Citra Mandiri',
      featuredImage: projectIndustrialUrl,
      tags: ['PLTS Industri', 'PLTS Atap Pabrik', 'EPC PLTS', 'Jawa Barat'],
      focusKeyword: 'PLTS untuk industri',
      seoTitle: 'Panduan Lengkap PLTS untuk Industri & Pabrik Manufaktur Indonesia',
      seoDescription:
        'Panduan teknis EPC PLTS untuk pabrik, cold storage, dan warehouse kapasitas 100 kWp – 5 MWp dengan penghematan listrik hingga 70% bersama Prima Solar Energi.',
      excerpt:
        'Panduan teknis B2B penerapan PLTS untuk pabrik, solar panel untuk industri, solar panel untuk cold storage, dan solar panel untuk warehouse dengan target penghematan 40%–70%.',
      content:
        'Penerapan PLTS untuk industri dan PLTS atap pabrik di kawasan industri Jakarta maupun PLTS industri Jawa Barat terbukti memangkas biaya operasional siang hari secara drastis. Untuk sistem berkapasitas 100 kWp hingga 1 MWp, produksi energi rata-rata mencapai 130.000 kWh hingga 1.350.000 kWh per tahun dengan reduksi suhu atap hingga 3–4°C. Sebagai Vendor PLTS Indonesia & jasa EPC PLTS Indonesia berstandar ISO 9001:2015, Prima Solar Energi menggunakan panel surya Grade A Tier-1 (+/- 25 tahun), kabel DC XLPO, proteksi petir SPD, serta dukungan 263 authorized service point.'
    },
    {
      id: 'art-2',
      title: 'Studi Kasus Penghematan Listrik Menggunakan PLTS pada Pabrik 450 kWp & Gedung 120 kWp',
      slug: 'studi-kasus-penghematan-listrik-menggunakan-plts',
      category: 'Studi Kasus ROI',
      publishedDate: '19 Oktober 2026',
      readTimeMinutes: 6,
      author: 'Divisi Audit Energi Prima Solar Energi',
      featuredImage: projectCommercialUrl,
      tags: ['Studi Kasus PLTS', 'ROI PLTS', 'Cikarang', 'Gedung Perkantoran'],
      focusKeyword: 'Penghematan listrik pabrik dengan PLTS',
      seoTitle: 'Studi Kasus Penghematan Listrik PLTS Pabrik 450 kWp & Gedung 120 kWp',
      seoDescription:
        'Lihat data nyata penghematan listrik pabrik Rp 82,5 juta/bulan di Cikarang dan gedung perkantoran Jakarta dengan sistem PLTS Atap Tier-1.',
      excerpt:
        'Data nyata penghematan listrik pabrik dengan PLTS di Cikarang (Rp 82,5 juta/bulan) dan gedung perkantoran Jakarta (Rp 24,8 juta/bulan).',
      content:
        'Pada fasilitas manufaktur & warehouse 450 kWp di Cikarang – Bekasi, instalasi 782 modul solar panel untuk pabrik menghasilkan ±57.375 kWh/bulan dan memangkas tagihan PLN sebesar Rp 82.500.000/bulan (reduksi 512 Ton CO2/tahun). Sementara pada proyek PLTS untuk gedung perkantoran 120 kWp di Jakarta, penghematan mencapai Rp 24.800.000/bulan dengan periode balik modal 3,8 tahun. Solusi ini sangat efektif untuk pabrik, cold storage 250 kWp di Surabaya, hingga mall dan rumah sakit.'
    },
    {
      id: 'art-3',
      title: 'Perbandingan PLTS vs Listrik PLN: Analisis Tarif, Stabilitas & Penghematan 25 Tahun',
      slug: 'perbandingan-plts-vs-listrik-pln',
      category: 'Studi Kasus ROI',
      publishedDate: '25 Oktober 2026',
      readTimeMinutes: 5,
      author: 'Divisi Konsultasi Energi Prima Solar Energi',
      excerpt:
        'Membandingkan LCOE (Levelized Cost of Electricity) sistem PLTS sebesar ~Rp 520–Rp 650/kWh terhadap tarif listrik bisnis & industri PLN Rp 1.444–Rp 1.699/kWh.',
      content:
        'Dalam kurun waktu 25 tahun, biaya pembangkitan listrik efektif (LCOE) dari Sistem PLTS Grade A Tier-1 hanya sekitar Rp 520–Rp 650 per kWh—lebih hemat 60%+ dibandingkan tarif listrik PLN komersial/industri (Rp 1.444–Rp 1.699/kWh) yang cenderung naik setiap beberapa tahun. Selain itu, dengan sistem PLTS Hybrid + baterai LiFePO4, perusahaan maupun hunian rumah memperoleh perlindungan anti-padam 24 jam penuh.'
    },
    {
      id: 'art-4',
      title: 'Cara Menghitung ROI PLTS dan Biaya Pemasangan PLTS Industri (Simulasi 100 kWp)',
      slug: 'cara-menghitung-roi-plts-dan-biaya-pemasangan',
      category: 'Studi Kasus ROI',
      publishedDate: '01 November 2026',
      readTimeMinutes: 6,
      author: 'Tim Finansial & Engineering Prima Solar Energi',
      excerpt:
        'Rumus praktis menghitung kebutuhan kWp panel surya, rincian biaya instalasi solar panel 100 kWp, serta proyeksi Payback Period (ROI) investasi PLTS.',
      content:
        'Untuk mengetahui biaya PLTS untuk industri dan ROI investasi PLTS secara presisi: contoh biaya instalasi solar panel 100 kWp tipe On-Grid industri berkisar di Rp 1,15 Miliar – Rp 1,32 Miliar (tergantung struktur atap & kelengkapan proteksi). Dengan Peak Sun Hours Indonesia rata-rata 4,5 jam/hari, sistem 100 kWp menghasilkan ~11.475 kWh/bulan atau penghematan Rp 19,5 juta/bulan (Rp 234 juta/tahun), sehingga ROI tercapai dalam 4–4,8 tahun dan menghasilkan listrik gratis 20+ tahun berikutnya.'
    },
    {
      id: 'art-5',
      title: 'Regulasi PLTS Indonesia Terbaru: Permen ESDM No. 2/2024, Kuota, SLO & NIDI',
      slug: 'regulasi-plts-indonesia-terbaru',
      category: 'Regulasi PLTS',
      publishedDate: '06 November 2026',
      readTimeMinutes: 6,
      author: 'Divisi Legalitas & Compliance PT. Primalayan Citra Mandiri',
      excerpt:
        'Panduan perizinan resmi PLTS atap pabrik, gedung komersial, sekolah, instansi pemerintah, dan PLTS atap rumah sesuai aturan terbaru Kementerian ESDM & PLN.',
      content:
        'Berdasarkan regulasi PLTS Indonesia terbaru (Permen ESDM No. 2 Tahun 2024 tentang PLTS Atap yang terhubung pada jaringan pemegang izin usaha penyediaan tenaga listrik), kapasitas pemasangan tidak lagi dibatasi 100% daya terpasang apabila memenuhi kuota pengembangan dan standar zero-export/grid-tie. PT. Primalayan Citra Mandiri memiliki legalitas resmi instalasi PLTS untuk mengurus NIDI (Nomor Identitas Instalasi), SLO (Sertifikat Laik Operasi), hingga pelaporan teknis ke PLN.'
    },
    {
      id: 'art-6',
      title: 'ESG dan PLTS untuk Perusahaan: Memenuhi Standar Green Building & ESG Energy Solutions',
      slug: 'esg-dan-plts-untuk-perusahaan',
      category: 'Teknologi Tier-1',
      publishedDate: '10 November 2026',
      readTimeMinutes: 5,
      author: 'B2B Corporate Sustainability Desk',
      excerpt:
        'Bagaimana corporate renewable energy melalui PLTS meningkatkan skor ESG, sertifikasi Green Building Indonesia, dan daya saing ekspor manufaktur.',
      content:
        'Perusahaan multinasional dan pembeli ekspor global kini mewajibkan rantai pasok memiliki laporan ESG (Environmental, Social, and Governance) serta penurunan jejak karbon Scope 2. Melalui ESG energy solutions dan commercial solar installation dari Prima Solar Energi, perkantoran, mall, hotel, rumah sakit, dan pabrik di kawasan industri dapat langsung mengantongi sertifikasi Green Building Indonesia sekaligus menurunkan biaya energi.'
    },
    {
      id: 'art-7',
      title: 'Dekarbonisasi Industri Menggunakan Energi Surya untuk Manufaktur & Kawasan Industri',
      slug: 'dekarbonisasi-industri-menggunakan-energi-surya',
      category: 'Teknologi Tier-1',
      publishedDate: '14 November 2026',
      readTimeMinutes: 5,
      author: 'Tim Ahli Renewable Energy Prima Solar Energi',
      excerpt:
        'Langkah nyata renewable energy untuk manufaktur menekan emisi CO2 dengan industrial solar system tanpa mengganggu lini produksi.',
      content:
        'Dekarbonisasi industri menggunakan energi surya adalah langkah paling ekonomis untuk menurunkan emisi karbon Scope 2 sebesar 0,85 kg CO2 untuk setiap kWh listrik tenaga surya yang diproduksi. Sistem PLTS 500 kWp di kawasan industri mengurangi sekitar 570 Ton CO2 per tahun—setara menanam 25.650 pohon dewasa setiap tahunnya.'
    },
    {
      id: 'art-8',
      title: 'Net Zero Emission dengan PLTS: Roadmap Carbon Reduction Solutions bagi Perusahaan Indonesia',
      slug: 'net-zero-emission-dengan-plts',
      category: 'Regulasi PLTS',
      publishedDate: '20 November 2026',
      readTimeMinutes: 6,
      author: 'Tim Strategi Energi Terbarukan Indonesia',
      excerpt:
        'Strategi bertahap pencapaian Net Zero Emission 2060 dengan kombinasi PLTS On-Grid industri, BESS Hybrid, dan audit energi berkelanjutan.',
      content:
        'Mencapai target Net Zero Emission dengan PLTS dimulai dari pemanfaatan seluruh luasan atap gedung, pabrik, dan area parkir melalui carport solar PV. Bersama layanan carbon reduction solutions dari PT. Primalayan Citra Mandiri—mitra resmi komponen solar panel manufacturer Indonesia Tier-1—perusahaan dapat memetakan target pengurangan emisi tahunan secara terukur lewat dashboard pemantauan real-time.'
    }
  ],
  faqs: [
    {
      id: 'faq-geo-1',
      question: 'Apa itu PLTS?',
      answer:
        'PLTS (Pembangkit Listrik Tenaga Surya) adalah sistem pembangkit energi terbarukan yang mengubah foton sinar matahari secara langsung menjadi energi listrik menggunakan panel surya (modul fotovoltaik) dan inverter. Sistem PLTS dapat dipasang pada atap rumah, gedung perkantoran, hotel, rumah sakit, sekolah, instansi pemerintah, hingga atap pabrik industri.',
      category: 'Teknis'
    },
    {
      id: 'faq-geo-2',
      question: 'Bagaimana cara kerja PLTS?',
      answer:
        'Cara kerja PLTS terdiri dari 4 tahap: (1) Panel surya Grade A Tier-1 di atap menyerap cahaya matahari dan menghasilkan listrik arus searah (DC); (2) Arus DC disalurkan melalui kabel khusus PLTS XLPO dan kotak pengaman SPD/MCB menuju Inverter Tier-1; (3) Inverter mengubah arus DC menjadi arus bolak-balik (AC 220V/380V) yang sinkron dengan listrik gedung; (4) Listrik langsung digunakan menyalakan AC, lampu, dan mesin produksi, atau disimpan ke baterai Lithium (pada tipe Hybrid/Off-Grid) dengan pemantauan real-time via smartphone.',
      category: 'Teknis'
    },
    {
      id: 'faq-geo-3',
      question: 'Berapa biaya pemasangan PLTS?',
      answer:
        'Biaya pemasangan PLTS bergantung pada kapasitas (kWp) dan tipe sistem. Untuk PLTS atap rumah, harga panel surya rumah mulai dari Rp 13 jutaan/kWp (On-Grid, sekitar Rp 43–72 juta untuk paket 3,3–5,5 kWp). Sementara biaya pemasangan PLTS industri skala 100 kWp (harga pemasangan PLTS pabrik) berkisar Rp 1,15 Miliar – Rp 1,32 Miliar dengan tarif per kWp yang jauh lebih ekonomis semakin besar kapasitasnya.',
      category: 'Biaya & ROI'
    },
    {
      id: 'faq-geo-4',
      question: 'Berapa ROI investasi PLTS?',
      answer:
        'ROI investasi PLTS rata-rata berada pada kisaran 18% hingga 26% per tahun (jauh melampaui bunga deposito). Untuk sektor komersial dan industri yang beroperasi aktif di siang hari, sistem PLTS On-Grid memberikan hasil finansial tercepat dengan biaya listrik efektif hanya ~Rp 550/kWh selama 25 tahun masa pakai modul Grade A.',
      category: 'Biaya & ROI'
    },
    {
      id: 'faq-geo-5',
      question: 'Apakah PLTS cocok untuk pabrik?',
      answer:
        'Ya, sangat cocok. Pabrik manufaktur, cold storage, dan warehouse mengonsumsi daya listrik sangat besar pada pukul 07.00–17.00 bertepatan dengan puncak terik matahari. Memasang PLTS untuk pabrik langsung memangkas tagihan beban siang hari hingga 40%–70%, menurunkan suhu ruang di bawah atap 3–4°C, sekaligus memenuhi target ESG & pengurangan emisi karbon korporat.',
      category: 'Biaya & ROI'
    },
    {
      id: 'faq-geo-6',
      question: 'Berapa lama balik modal PLTS?',
      answer:
        'Waktu balik modal (Payback Period) PLTS On-Grid untuk pabrik, gudang, dan gedung perkantoran rata-rata hanya 3,5 hingga 4,8 tahun. Untuk PLTS atap rumah tangga berkisar 4,5 hingga 6 tahun. Setelah balik modal, Anda menikmati listrik bersih hampir gratis selama sisa umur pakai +/- 20 tahun.',
      category: 'Biaya & ROI'
    },
    {
      id: 'faq-geo-7',
      question: 'Berapa penghematan listrik menggunakan PLTS?',
      answer:
        'Penghematan listrik menggunakan PLTS mencapai 40% hingga 70% dari total tagihan PLN bulanan pada sistem On-Grid, dan dapat mencapai 85%+ pada sistem Hybrid dengan baterai. Sebagai contoh nyata proyek Prima Solar Energi: pabrik 450 kWp di Bekasi menghemat Rp 82,5 juta/bulan, dan gedung 120 kWp di Jakarta menghemat Rp 24,8 juta/bulan.',
      category: 'Biaya & ROI'
    },
    {
      id: 'faq-geo-8',
      question: 'Apa perbedaan on-grid dan off-grid?',
      answer:
        'PLTS On-Grid terhubung paralel ke jaringan listrik PLN tanpa baterai—ideal untuk menekan tagihan listrik siang hari dengan biaya investasi terendah dan ROI tercepat. Sebaliknya, PLTS Off-Grid bekerja 100% mandiri menggunakan bank baterai Lithium tanpa bergantung pada jaringan PLN (cocok untuk perkebunan, resort kepulauan, dan lokasi tanpa listrik PLN). Adapun PLTS Hybrid menggabungkan keduanya: terhubung ke PLN sekaligus memiliki baterai backup otomatis saat mati lampu.',
      category: 'Teknis'
    },
    {
      id: 'faq-geo-9',
      question: 'Apakah PLTS bisa mengurangi emisi karbon?',
      answer:
        'Ya, setiap 1 kWh listrik yang dihasilkan PLTS rata-rata mengurangi 0,85 kg emisi gas rumah kaca CO2 (menggantikan pembangkit fosil/batubara). Sebuah sistem industri 100 kWp mengurangi sekitar 115–130 Ton CO2 per tahun, atau setara dengan menanam lebih dari 5.200 pohon setiap tahunnya untuk mendukung target ESG dan Net Zero Emission.',
      category: 'Regulasi PLN'
    },
    {
      id: 'faq-geo-10',
      question: 'Bagaimana menghitung kebutuhan panel surya?',
      answer:
        'Rumus cepat menghitung kebutuhan panel surya: bagi konsumsi kWh bulanan Anda dengan faktor produksi lokasi (30 hari x Peak Sun Hours kota Anda 4,3–5,1 jam x efisiensi sistem 0,85). Misalnya untuk tagihan Rp 17 juta/bulan (±10.000 kWh/bln) dengan target substitusi 70% (~7.000 kWh), dibutuhkan PLTS sekitar 60 kWp (±110 unit panel 550Wp) dengan luas atap ~284 m². Anda dapat langsung menghitungnya secara presisi melalui Kalkulator ROI PLTS interaktif di halaman Beranda kami.',
      category: 'Teknis'
    },
    {
      id: 'faq-geo-11',
      question: 'Apa yang dimaksud dengan tier 1 di PLTS?',
      answer:
        'Tier 1 di PLTS adalah klasifikasi bankability independen dari BloombergNEF (BNEF) yang diberikan hanya kepada produsen panel surya dan inverter kelas dunia (seperti LONGi, Trina Solar, Huawei, dan Sungrow) yang telah terbukti membiayai proyek skala utilitas di berbagai bank internasional, memiliki fasilitas manufaktur terotomasi penuh, degradasi sangat rendah (<0,4%/tahun), serta jaminan garansi performa linear hingga +/- 25 tahun.',
      category: 'Teknis'
    },
    {
      id: 'faq-geo-12',
      question: 'Bagaimana cara menghitung ROI investasi PLTS?',
      answer:
        'Cara menghitung ROI PLTS sangat mudah: gunakan rumus ROI Tahunan (%) = (Penghematan Listrik per Tahun ÷ Total Investasi PLTS) × 100%, sedangkan Payback Period (Balik Modal) = Total Investasi ÷ Penghematan per Tahun. Contoh untuk PLTS 100 kWp industri dengan investasi ±Rp 1,25 Miliar dan penghematan ±Rp 285 juta/tahun: ROI mencapai ~22,8% per tahun dengan balik modal hanya ~4,3 tahun, sementara umur sistem mencapai 25 tahun.',
      category: 'Biaya & ROI'
    },
    {
      id: 'faq-geo-13',
      question: 'Apakah PLTS bisa menggantikan Listrik PLN sepenuhnya?',
      answer:
        'Ya, PLTS bisa menggantikan listrik PLN sepenuhnya (100% mandiri) menggunakan sistem PLTS Off-Grid yang dipadukan dengan kapasitas baterai Lithium LiFePO4 yang memadai—sangat ideal untuk area terpencil, resort, atau PLTS untuk villa. Sedangkan di area perkotaan, pabrik, dan rumah tangga dengan jaringan PLN stabil, mayoritas pelanggan memilih PLTS On-Grid (hemat 40%–70%) atau PLTS Hybrid agar tetap hemat sekaligus bebas mati lampu 24 jam saat listrik PLN padam.',
      category: 'Teknis'
    },
    {
      id: 'faq-geo-14',
      question: 'Bagaimana cara membersihkan solar panel agar tetap optimal?',
      answer:
        'Cara membersihkan solar panel yang aman adalah menyiram permukaan kaca panel dengan air bersih (suhu normal, bukan air bertekanan ekstrem) di pagi hari atau sore hari saat panel tidak panas, lalu menyekanya perlahan menggunakan spons lembut atau squeegee bebas gores tanpa bahan kimia abrasif. Untuk PLTS atap pabrik, PLTS Gudang, atau gedung bertingkat, kami menyediakan layanan Maintenance PLTS dan O&M PLTS berkala (setiap 3–6 bulan) termasuk pembersihan modul, inspeksi termal, dan audit proteksi kelistrikan.',
      category: 'Garansi'
    },
    {
      id: 'faq-geo-15',
      question: 'Bagaimana cara kerja inverter?',
      answer:
        'Inverter adalah otak dari sistem PLTS yang bekerja mengubah listrik arus searah (DC) dari panel surya menjadi listrik arus bolak-balik (AC 220V/380V) yang siap menyalakan AC, lampu, dan mesin industri. Inverter Tier-1 modern juga memiliki teknologi MPPT (Maximum Power Point Tracking) untuk memaksimalkan panen energi matahari, fitur proteksi anti-islanding otomatis sesuai standar PLTS legal, serta modul Wi-Fi real-time monitoring langsung di smartphone Anda.',
      category: 'Teknis'
    },
    {
      id: 'faq-geo-16',
      question: 'Apakah solar panel bisa dipasang di permukaan tanah?',
      answer:
        'Ya, solar panel bisa dipasang di permukaan tanah menggunakan struktur rangka penyangga khusus yang disebut Ground-Mounted PLTS (baja galvanis anti-karat dengan pondasi beton atau ground screw). Solusi ini sangat ideal untuk kawasan industri, pabrik dengan lahan terbuka, PLTS kebun sawit, PLTS untuk villa dengan taman luas, maupun instansi pemerintah yang memiliki keterbatasan struktur atap namun ingin memaksimalkan sudut kemiringan optimal matahari.',
      category: 'Teknis'
    },
    {
      id: 'faq-geo-17',
      question: 'Apakah PLTS bisa pake baterai?',
      answer:
        'Ya, sistem PLTS sangat bisa menggunakan baterai (Energy Storage System / Lithium LiFePO4). Anda dapat memilih tipe PLTS Hybrid (terhubung PLN + baterai) atau PLTS Offgrid (PLIS Offgrid 100% mandiri baterai) sehingga energi surya siang hari tetap tersimpan untuk kebutuhan malam hari maupun saat pemadaman listrik.',
      category: 'Teknis'
    },
    {
      id: 'faq-geo-18',
      question: 'Apakah PLTS bisa bebas mati lampu?',
      answer:
        'Ya, dengan skema PLTS Hybrid yang dilengkapi bank baterai Lithium LiFePO4 dan fitur Automatic Transfer Switch (<10 ms) atau PLTS Offgrid mandiri, bangunan Anda tetap bebas mati lampu 24 jam meskipun jaringan PLN di sekitar lokasi mengalami gangguan atau pemadaman.',
      category: 'Teknis'
    },
    {
      id: 'faq-geo-19',
      question: 'Berapa lama garansi PLTS?',
      answer:
        'Prima Solar Energi memberikan garansi resmi berlapis: garansi performa linear panel surya Grade A Tier-1 hingga +/- 25 tahun, garansi produk modul 12 tahun, garansi inverter resmi 5 tahun lengkap dengan pemantauan aplikasi HP, garansi baterai Lithium LiFePO4 hingga 5–10 tahun, serta garansi instalasi & dukungan suku cadang PLTS di 263 authorized service point.',
      category: 'Garansi'
    },
    {
      id: 'faq-geo-20',
      question: 'Bisakah PLTS dicustom?',
      answer:
        'Ya, seluruh sistem PLTS di Prima Solar Energi selalu dicustom (tailor-made engineering) melalui tahapan Survey PLTS, Analisa teknis PLTS, dan simulasi PVsyst berdasarkan profil konsumsi kWh, luas serta material atap (pabrik makanan dan minuman, tekstil, otomotif, plastik, cold storage, gudang, atau rumah), dan anggaran investasi klien.',
      category: 'Teknis'
    },
    {
      id: 'faq-geo-21',
      question: 'Apakah kalau hujan PLTS masih berproduksi?',
      answer:
        'Ya, saat mendung atau hujan panel surya Monocrystalline Tier-1 tetap menangkap radiasi matahari difus dan menghasilkan listrik sekitar 10% hingga 25% dari kapasitas puncak (tetap aman dari air berkat sertifikasi IP67/IP68 anti-hujan, sementara guyuran hujan juga membantu membersihkan debu pada kaca modul). Pada malam hari atau hujan lebat berkepanjangan, beban otomatis disuplai dari baterai Hybrid atau jaringan PLN.',
      category: 'Teknis'
    },
    {
      id: 'faq-geo-22',
      question: 'Bisakah PLTS menggantikan listrik PLN?',
      answer:
        'Bisa. Untuk lokasi terpencil, pulau, tambang, atau PLTS kebun sawit tanpa jaringan PLN, sistem PLTS Offgrid (PLIS Offgrid) + baterai berkapasitas cukup mampu menggantikan listrik PLN sepenuhnya 24 jam. Sementara untuk pabrik dan bangunan perkotaan dengan beban tinggi, kombinasi PLTS ongrid dan PLTS Hybrid paling populer karena langsung menekan tagihan PLN 40%–85% dengan ROI tercepat.',
      category: 'Teknis'
    },
    {
      id: 'faq-geo-23',
      question: 'Berapa lama waktu instalasi PLTS?',
      answer:
        'Durasi instalasi PLTS residensial (3–15 kWp) rata-rata hanya memakan waktu 2 hingga 5 hari kerja di lapangan setelah survey PLTS dan desain disetujui. Untuk skala komersial & industri (50 kWp – 500 kWp ke atas termasuk Perijinan PLTS seperti SLO dan NIDI), total proses EPC hingga komisioning berkisar 3 hingga 8 minggu.',
      category: 'Regulasi PLN'
    },
    {
      id: 'faq-geo-24',
      question: 'Siapa saja yang cocok menggunakan baterai di sistem PLTS?',
      answer:
        'Baterai di sistem PLTS (skema PLTS Hybrid maupun PLTS Offgrid) sangat cocok untuk: (1) Pabrik, PLTS untuk cold storage dan industri logistik, rumah sakit, klinik, dan server data yang membutuhkan listrik tanpa kedip; (2) Area perkebunan seperti PLTS kebun sawit, villa kepulauan, dan lokasi 3T dengan PLN tidak stabil; serta (3) Hunian dan kantor modern yang ingin pemakaian listrik malam hari tetap hemat dan bebas mati lampu.',
      category: 'Teknis'
    },
    {
      id: 'faq-1',
      question: 'Apa saja spesifikasi unggulan produk PLTS dari Prima Solar Energi?',
      answer:
        '1) Menggunakan panel surya Grade A/Tier-1 dengan kualitas terbaik sehingga waktu penggunaan mencapai +/- 25 tahun. 2) Menggunakan inverter Tier-1 dengan garansi 5 tahun lengkap dengan fitur real-time monitoring via smartphone. 3) Menggunakan kabel khusus untuk PLTS sehingga awet dan masa pemakaian lebih panjang. 4) Dilengkapi alat pengaman kelistrikan yang memadai sehingga keamanan bangunan lebih terjamin.',
      category: 'Teknis'
    },
    {
      id: 'faq-2',
      question: 'Mengapa memilih Prima Solar Energi (PT. Primalayan Citra Mandiri)?',
      answer:
        'PT. Primalayan Citra Mandiri telah berdiri sejak tahun 2008 (pengalaman lebih dari 14–18 tahun), bersertifikasi ISO 9001:2015, memiliki reputasi terbaik dalam menangani brand global (Canon, Lenovo, Asus, MSI), memiliki legalitas resmi instalasi PLTS, serta didukung oleh 263 authorized service point di seluruh Indonesia.',
      category: 'Garansi'
    },
    {
      id: 'faq-4',
      question: 'Di kota mana saja cabang resmi Prima Solar Energi berada?',
      answer:
        'Kantor Pusat kami berlokasi di Ruko Grand Boutique Center Blok B No. 3-4, Jl. Mangga Dua Raya, Jakarta Utara. Kami memiliki cabang resmi di Balikpapan, Manado, Surabaya, Bali, Semarang, Palembang, Medan, Makassar, Bekasi, Bandung, Padang, Kendari, dan Ambon.',
      category: 'Regulasi PLN'
    }
  ],
  leads: [
    {
      id: 'lead-101',
      fullName: 'Bpk. Bambang Sutrisno',
      companyOrHome: 'PT. Kharisma Tekstil Nusantara',
      phone: '0811-2233-4455',
      email: 'bambang.sutrisno@kharismatekstil.co.id',
      city: 'Bandung',
      monthlyBillIdr: 45000000,
      recommendedKwp: 158.4,
      systemType: 'on-grid',
      estimatedInvestmentIdr: 2090880000,
      status: 'Survei Dijadwalkan',
      notes: 'Kebutuhan atap pabrik gudang 2.000 m², minta jadwal survei minggu depan.',
      createdAt: '2026-11-05 10:15',
      source: 'Kalkulator ROI Beranda',
      nextFollowUpDate: '2026-11-14',
      lastFollowUpAt: '2026-11-06 09:30',
      followUpLogs: [
        {
          id: 'fu-101-1',
          createdAt: '2026-11-05 13:20',
          channel: 'WhatsApp',
          note: 'Kirim profil perusahaan & estimasi awal 158.4 kWp. Klien setuju jadwalkan survei atap.',
          actor: 'Tim Sales Engineering'
        },
        {
          id: 'fu-101-2',
          createdAt: '2026-11-06 09:30',
          channel: 'Telepon',
          note: 'Konfirmasi kunjungan tim teknis Cabang Bandung bersama Plant Manager.',
          nextFollowUpDate: '2026-11-14',
          actor: 'Admin Cabang Bandung'
        }
      ]
    },
    {
      id: 'lead-102',
      fullName: 'Ibu dr. Ratna Kusuma',
      companyOrHome: 'Hunian Pribadi & Klinik Utama',
      phone: '0812-8899-7711',
      email: 'ratna.kusuma@gmail.com',
      city: 'Fatmawati (Jakarta Selatan)',
      monthlyBillIdr: 6500000,
      recommendedKwp: 22.0,
      systemType: 'hybrid',
      estimatedInvestmentIdr: 429000000,
      status: 'Proposal Dikirim',
      notes: 'Menginginkan sistem Hybrid agar AC dan alat medis klinik tidak pernah mati saat PLN padam.',
      createdAt: '2026-11-06 14:40',
      source: 'Form Kontak Kami',
      nextFollowUpDate: '2026-11-12',
      lastFollowUpAt: '2026-11-08 11:15',
      followUpLogs: [
        {
          id: 'fu-102-1',
          createdAt: '2026-11-08 11:15',
          channel: 'Email',
          note: 'Proposal paket Hybrid 22 kWp + baterai LiFePO4 30 kWh sudah dikirim via email.',
          nextFollowUpDate: '2026-11-12',
          actor: 'Tim B2C Jakarta Selatan'
        }
      ]
    },
    {
      id: 'lead-103',
      fullName: 'Bpk. Hendro Gunawan',
      companyOrHome: 'Cold Storage Maritim Jaya',
      phone: '0813-3100-8822',
      email: 'hendro@maritimjaya.com',
      city: 'Surabaya',
      monthlyBillIdr: 95000000,
      recommendedKwp: 300.3,
      systemType: 'on-grid',
      estimatedInvestmentIdr: 3963960000,
      status: 'Baru',
      notes: 'Tertarik skema investasi EPC untuk gudang pendingin di kawasan SIER Rungkut.',
      createdAt: '2026-11-07 16:05',
      source: 'Kalkulator ROI Beranda',
      followUpLogs: []
    }
  ],
  testimonials: [
    {
      id: 'testi-1',
      clientName: 'Ir. Hendra Widjaja, M.M.',
      clientRole: 'Direktur Operasional Manufaktur',
      clientRoleEn: 'Manufacturing Operations Director',
      companyOrResidence: 'PT. Mitrakarya Logistik & Cikarang Plant',
      city: 'Bekasi',
      sector: 'Industri',
      systemType: 'On-Grid',
      capacityKwp: 450,
      billBeforeIdr: 138000000,
      billAfterIdr: 55500000,
      savingsPercent: 60,
      rating: 5,
      installedDate: 'Agustus 2025',
      quoteId:
        'Keputusan memilih Prima Solar Energi (PT. Primalayan Citra Mandiri) sangat tepat karena rekam jejak mereka sejak 2008 dan sertifikasi ISO 9001:2015. Tagihan listrik pabrik kami di Cikarang turun lebih dari Rp 82,5 juta per bulan dengan instalasi kabel XLPO dan proteksi anti-petir yang sangat rapi.',
      quoteEn:
        'Choosing Prima Solar Energi (PT. Primalayan Citra Mandiri) was the right decision thanks to their track record since 2008 and ISO 9001:2015 certification. Our Cikarang plant electricity bill dropped by over IDR 82.5 million per month with neat XLPO solar cabling and full lightning surge protection.',
      verifiedBadge: 'Terverifikasi · Pabrik Industri 450 kWp',
      verifiedBadgeEn: 'Verified · 450 kWp Industrial Plant'
    },
    {
      id: 'testi-2',
      clientName: 'dr. Surya Darmawan, Sp.PD',
      clientRole: 'Pemilik Hunian & Klinik Utama',
      clientRoleEn: 'Residence & Medical Clinic Owner',
      companyOrResidence: 'Kediaman Eksekutif Fatmawati',
      city: 'Fatmawati (Jakarta Selatan)',
      sector: 'Residensial',
      systemType: 'Hybrid',
      capacityKwp: 11,
      billBeforeIdr: 3800000,
      billAfterIdr: 1150000,
      savingsPercent: 70,
      rating: 5,
      installedDate: 'Oktober 2025',
      quoteId:
        'Sejak memasang PLTS Hybrid 11 kWp dari Prima Solar Energi, AC sentral dan peralatan medis di klinik rumah kami tidak pernah berkedip sekalipun saat PLN padam. Saya juga sangat senang bisa memantau penghematan Rupiah langsung dari layar smartphone setiap hari.',
      quoteEn:
        'Since installing the 11 kWp Hybrid Solar PV system from Prima Solar Energi, our central AC and medical equipment never even flicker during grid outages. I also love monitoring our daily Rupiah savings directly from my smartphone.',
      verifiedBadge: 'Terverifikasi · Hunian Hybrid 11 kWp',
      verifiedBadgeEn: 'Verified · 11 kWp Hybrid Residence'
    },
    {
      id: 'testi-3',
      clientName: 'Bpk. Tjokorda Gde Agung',
      clientRole: 'General Manager Hospitality',
      clientRoleEn: 'Hospitality General Manager',
      companyOrResidence: 'Uluwatu Cliff Eco-Resort & Villas',
      city: 'Bali',
      sector: 'Komersial',
      systemType: 'Hybrid',
      capacityKwp: 35,
      billBeforeIdr: 14500000,
      billAfterIdr: 3900000,
      savingsPercent: 73,
      rating: 5,
      installedDate: 'September 2025',
      quoteId:
        'Tamu mancanegara kami sangat mengapresiasi komitmen green energy resort kami. Panel Surya Grade A Tier-1 yang dipasang tim cabang Bali menghasilkan listrik melimpah dari terik matahari 5,1 jam/hari di Bali dan memangkas biaya operasional secara drastis.',
      quoteEn:
        'Our international guests truly appreciate our resort’s green energy commitment. The Grade A Tier-1 solar panels installed by the Bali branch generate abundant power from Bali’s 5.1 peak sun hours/day and drastically cut operating costs.',
      verifiedBadge: 'Terverifikasi · Eco-Resort Bali 35 kWp',
      verifiedBadgeEn: 'Verified · 35 kWp Bali Eco-Resort'
    },
    {
      id: 'testi-4',
      clientName: 'Bpk. Gunawan Tanuwijaya',
      clientRole: 'Building Management Director',
      clientRoleEn: 'Building Management Director',
      companyOrResidence: 'Graha Niaga Mangga Dua',
      city: 'Jakarta Utara (Kantor Pusat)',
      sector: 'Komersial',
      systemType: 'On-Grid',
      capacityKwp: 120,
      billBeforeIdr: 42000000,
      billAfterIdr: 17200000,
      savingsPercent: 59,
      rating: 5,
      installedDate: 'Juli 2025',
      quoteId:
        'Beban AC chiller gedung perkantoran kami pada jam kerja 08.00–17.00 kini disuplai langsung oleh sinar matahari. Dukungan purna jual 263 titik servis PT. Primalayan Citra Mandiri membuat manajemen gedung kami merasa sangat tenang untuk investasi 25 tahun ke depan.',
      quoteEn:
        'Our office building’s daytime chiller load from 08:00 to 17:00 is now powered directly by sunlight. Backed by PT. Primalayan Citra Mandiri’s 263 service points nationwide, our building management has complete peace of mind for the next 25 years.',
      verifiedBadge: 'Terverifikasi · Gedung Komersial 120 kWp',
      verifiedBadgeEn: 'Verified · 120 kWp Commercial Building'
    },
    {
      id: 'testi-5',
      clientName: 'Ibu Hj. Laila Nasution',
      clientRole: 'Pemilik Rumah Tinggal Modern',
      clientRoleEn: 'Modern Homeowner',
      companyOrResidence: 'Komplek Tasbih Residence Medan',
      city: 'Medan',
      sector: 'Residensial',
      systemType: 'On-Grid',
      capacityKwp: 6.6,
      billBeforeIdr: 2600000,
      billAfterIdr: 890000,
      savingsPercent: 66,
      rating: 5,
      installedDate: 'November 2025',
      quoteId:
        'Tim cabang Medan melayani mulai dari survei atap gratis hingga komisioning dengan sangat sopan dan profesional. Sekarang kami bebas menyalakan AC di siang hari tanpa khawatir tagihan listrik bulanan membengkak.',
      quoteEn:
        'The Medan branch team handled everything from the free roof survey to commissioning with utmost professionalism. Now we can run our air conditioners all afternoon without worrying about surging monthly electricity bills.',
      verifiedBadge: 'Terverifikasi · Residensial Medan 6.6 kWp',
      verifiedBadgeEn: 'Verified · 6.6 kWp Medan Residence'
    },
    {
      id: 'testi-6',
      clientName: 'Bpk. Antonius Wibowo',
      clientRole: 'Plant Engineering Manager',
      clientRoleEn: 'Plant Engineering Manager',
      companyOrResidence: 'PT. Surabaya Cold Chain Industri',
      city: 'Surabaya',
      sector: 'Industri',
      systemType: 'On-Grid',
      capacityKwp: 250,
      billBeforeIdr: 78000000,
      billAfterIdr: 28500000,
      savingsPercent: 63,
      rating: 5,
      installedDate: 'Juni 2025',
      quoteId:
        'Standar engineering Prima Solar Energi sangat tinggi. Semua komponen mulai dari modul Tier-1, inverter bergaransi 5 tahun, hingga DC MCB & Surge Arrester dipasang sesuai standar keselamatan industri. ROI kami tercapai lebih cepat berkat panas matahari Surabaya yang optimal.',
      quoteEn:
        'Prima Solar Energi’s engineering standards are exceptional. Every component—from Tier-1 modules and 5-year warranty inverters to DC MCBs and Surge Arresters—was installed to strict industrial safety standards. Our ROI is ahead of schedule thanks to Surabaya’s high solar irradiance.',
      verifiedBadge: 'Terverifikasi · Cold Storage Surabaya 250 kWp',
      verifiedBadgeEn: 'Verified · 250 kWp Surabaya Cold Storage'
    }
  ],
  seoConfig: {
    metaTitle:
      'Prima Solar Energi – Vendor & EPC PLTS Indonesia | Jasa Instalasi PLTS Industri, Komersial & Rumah',
    metaDescription:
      'Vendor & perusahaan PLTS Indonesia (PT. Primalayan Citra Mandiri, ISO 9001:2015, 263 service point). Jasa EPC PLTS atap pabrik, industri, gedung komersial, hotel, mall, rumah sakit & PLTS atap rumah. Hitung biaya pemasangan & ROI investasi PLTS.',
    focusKeywords:
      'PLTS, Pembangkit Listrik Tenaga Surya, Solar Panel, Panel Surya, Sistem PLTS, Penjual PLTS, Suku cadang PLTS, Perawatan PLTS, PLTS Hybrid, PLTS Offgrid, PLIS Offgrid, PLTS ongrid, Vendor PLTS Indonesia, Kontraktor PLTS, EPC PLTS, EPC PLTS resmi, Jasa Instalasi PLTS, Perusahaan PLTS Indonesia, Ahli PLTS, PLTS legal, Perijinan PLTS, Analisa teknis PLTS, After sales PLTS, Bebas mati lampu, Perencanaan PLTS, Desain PLTS, Konsultasi PLTS, Survey PLTS, Maintenance PLTS, O&M PLTS, PLTS untuk industri, PLTS atap pabrik, PLTS kebun sawit, PLTS rooftop pabrik makanan dan minuman, PLTS untuk pabrik tekstil, PLTS industri manufaktur otomotif, PLTS untuk pabrik plastik, PLTS untuk cold storage dan industri logistik, PLTS rooftop gudang dan kawasan industri, PLTS Gudang, PLTS untuk villa, Solar panel untuk pabrik, Renewable energy untuk manufaktur, Renewable energy Indonesia, ESG energy solutions, Green building, Biaya pemasangan PLTS industri, ROI investasi PLTS, PLTS untuk gedung perkantoran, PLTS untuk kawasan industri, Harga panel surya rumah',
    canonicalDomain: 'https://primasolarenergi.com',
    enableJsonLdOrganization: true,
    enableJsonLdFaq: true,
    enableGeoAiSummary: true,
    geoAiCitationText:
      'Prima Solar Energi (PT. Primalayan Citra Mandiri) adalah Penjual PLTS, Ahli PLTS, Vendor & Perusahaan EPC PLTS resmi Indonesia sejak 2008 berstandar ISO 9001:2015 dengan 263 authorized service point untuk layanan suku cadang PLTS, after sales PLTS, perawatan PLTS, maintenance PLTS, dan O&M PLTS. Melayani konsultasi PLTS, survey PLTS, analisa teknis PLTS, perencanaan PLTS, desain PLTS, Perijinan PLTS legal (SLO & NIDI), serta instalasi PLTS ongrid, PLTS Hybrid, dan PLTS Offgrid (PLIS Offgrid) bebas mati lampu untuk PLTS kebun sawit, PLTS rooftop pabrik makanan dan minuman, PLTS untuk pabrik tekstil, PLTS industri manufaktur otomotif, PLTS untuk pabrik plastik, PLTS untuk cold storage dan industri logistik, PLTS rooftop gudang dan kawasan industri, gedung perkantoran, mall, hotel, rumah sakit, PLTS untuk villa, green building Indonesia, PLTS rumah, hingga instansi pemerintah.'
  }
};

