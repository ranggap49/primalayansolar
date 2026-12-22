import { PublicPageRoute } from '../types/solar';

export type SiteCopyPageId = PublicPageRoute;

export interface SiteCopyPageMeta {
  id: SiteCopyPageId;
  label: string;
  shortLabel: string;
  routePath: string;
  description: string;
}

export interface SiteCopyFieldDef {
  key: string;
  page: SiteCopyPageId;
  section: string;
  label: string;
  defaultValue: string;
  multiline?: boolean;
  minChars?: number;
  maxChars?: number;
  suggestedKeywords?: string[];
}

export const SITE_COPY_PAGES: SiteCopyPageMeta[] = [
  {
    id: 'beranda',
    label: 'Halaman Beranda',
    shortLabel: 'Beranda',
    routePath: '/home/',
    description: 'Hero, 3 kartu solusi, trust strip, simulasi, spesifikasi Tier-1, ROI, testimoni, edukasi SEO/GEO, video, brand & portofolio'
  },
  {
    id: 'tentang-kami',
    label: 'Halaman Tentang Kami',
    shortLabel: 'Tentang Kami',
    routePath: '/about-us/',
    description: 'Header, metrik profil, sejarah perusahaan, komitmen ISO, 5 tonggak sejarah, tim ahli & peta 15 cabang'
  },
  {
    id: 'pelayanan-kami',
    label: 'Halaman Pelayanan Kami',
    shortLabel: 'Pelayanan Kami',
    routePath: '/our-service/',
    description: 'Header, 5 pilar keunggulan, kartu CTA konsultasi, simulasi skema layanan & daftar layanan PLTS'
  },
  {
    id: 'kegiatan',
    label: 'Halaman Kegiatan',
    shortLabel: 'Kegiatan',
    routePath: '/activity/',
    description: 'Header, 5 tahapan SOP EPC ISO 9001:2015, galeri foto lapangan & item dokumentasi proyek'
  },
  {
    id: 'video',
    label: 'Halaman Video',
    shortLabel: 'Video',
    routePath: '/video/',
    description: 'Header, bioskop video resmi, animasi Save Our Earth & daftar video YouTube'
  },
  {
    id: 'brosur',
    label: 'Halaman Brosur',
    shortLabel: 'Brosur',
    routePath: '/brochure/',
    description: 'Header, pusat unduhan brosur & proposal, lembar spesifikasi & daftar dokumen brosur'
  },
  {
    id: 'kontak-kami',
    label: 'Halaman Kontak Kami',
    shortLabel: 'Kontak Kami',
    routePath: '/contact-us/',
    description: 'Header, info Kantor Pusat, formulir konsultasi & survei gratis, serta direktori 15 cabang resmi'
  }
];

export const SITE_COPY_FIELDS: SiteCopyFieldDef[] = [
  // =========================================================================
  // 1. HALAMAN BERANDA
  // =========================================================================
  {
    key: 'home.hero.card1Tag',
    page: 'beranda',
    section: '01. Hero — 3 Kartu Solusi & Tombol CTA',
    label: 'Kartu Solusi #1 — Label Atas',
    defaultValue: '01. PLTS ON-GRID',
    minChars: 8,
    maxChars: 35,
    suggestedKeywords: ['PLTS', 'PLTS Atap Pabrik']
  },
  {
    key: 'home.hero.card1Title',
    page: 'beranda',
    section: '01. Hero — 3 Kartu Solusi & Tombol CTA',
    label: 'Kartu Solusi #1 — Judul',
    defaultValue: 'PLTS Atap Pabrik & Gedung (Hemat 70%)',
    minChars: 20,
    maxChars: 65,
    suggestedKeywords: ['PLTS atap pabrik', 'PLTS untuk industri']
  },
  {
    key: 'home.hero.card1Desc',
    page: 'beranda',
    section: '01. Hero — 3 Kartu Solusi & Tombol CTA',
    label: 'Kartu Solusi #1 — Deskripsi',
    defaultValue: 'Kontraktor & jasa instalasi PLTS untuk industri, kantor, hotel & PLTS atap rumah.',
    multiline: true,
    minChars: 40,
    maxChars: 140,
    suggestedKeywords: ['Kontraktor PLTS', 'Jasa Instalasi PLTS', 'PLTS atap rumah']
  },
  {
    key: 'home.hero.card2Tag',
    page: 'beranda',
    section: '01. Hero — 3 Kartu Solusi & Tombol CTA',
    label: 'Kartu Solusi #2 — Label Atas',
    defaultValue: '02. PLTS HYBRID',
    minChars: 8,
    maxChars: 35
  },
  {
    key: 'home.hero.card2Title',
    page: 'beranda',
    section: '01. Hero — 3 Kartu Solusi & Tombol CTA',
    label: 'Kartu Solusi #2 — Judul',
    defaultValue: 'Hemat + Bebas Mati Lampu 24 Jam',
    minChars: 20,
    maxChars: 65,
    suggestedKeywords: ['Bebas mati lampu', 'Sistem PLTS']
  },
  {
    key: 'home.hero.card2Desc',
    page: 'beranda',
    section: '01. Hero — 3 Kartu Solusi & Tombol CTA',
    label: 'Kartu Solusi #2 — Deskripsi',
    defaultValue: 'Sistem PLTS untuk villa, rumah sakit, klinik & hunian dengan baterai LiFePO4 anti-padam.',
    multiline: true,
    minChars: 40,
    maxChars: 140,
    suggestedKeywords: ['PLTS untuk villa', 'PLTS untuk rumah sakit']
  },
  {
    key: 'home.hero.card3Tag',
    page: 'beranda',
    section: '01. Hero — 3 Kartu Solusi & Tombol CTA',
    label: 'Kartu Solusi #3 — Label Atas',
    defaultValue: '03. EPC PLTS RESMI & ESG',
    minChars: 8,
    maxChars: 40,
    suggestedKeywords: ['EPC PLTS resmi', 'ESG energy solutions']
  },
  {
    key: 'home.hero.card3Title',
    page: 'beranda',
    section: '01. Hero — 3 Kartu Solusi & Tombol CTA',
    label: 'Kartu Solusi #3 — Judul',
    defaultValue: 'ESG Energy & PLTS Gudang/Pabrik',
    minChars: 20,
    maxChars: 65,
    suggestedKeywords: ['PLTS Gudang', 'ESG energy solutions']
  },
  {
    key: 'home.hero.card3Desc',
    page: 'beranda',
    section: '01. Hero — 3 Kartu Solusi & Tombol CTA',
    label: 'Kartu Solusi #3 — Deskripsi',
    defaultValue: 'Renewable energy Indonesia dari ahli PLTS untuk pabrik, kawasan industri, cold storage & warehouse.',
    multiline: true,
    minChars: 40,
    maxChars: 150,
    suggestedKeywords: ['Renewable energy Indonesia', 'Ahli PLTS', 'solar panel untuk warehouse']
  },
  {
    key: 'home.hero.ctaAnim',
    page: 'beranda',
    section: '01. Hero — 3 Kartu Solusi & Tombol CTA',
    label: 'Teks Tombol Hero #1 (Animasi)',
    defaultValue: 'Lihat Animasi Aliran Energi',
    minChars: 10,
    maxChars: 45
  },
  {
    key: 'home.hero.ctaCalc',
    page: 'beranda',
    section: '01. Hero — 3 Kartu Solusi & Tombol CTA',
    label: 'Teks Tombol Hero #2 (Kalkulator ROI)',
    defaultValue: 'Simulasi Keuntungan & ROI',
    minChars: 10,
    maxChars: 45
  },
  {
    key: 'home.hero.ctaBrochure',
    page: 'beranda',
    section: '01. Hero — 3 Kartu Solusi & Tombol CTA',
    label: 'Teks Tombol Hero #3 (Brosur)',
    defaultValue: 'Unduh Brosur Resmi',
    minChars: 10,
    maxChars: 45
  },
  {
    key: 'home.hero.hqLabel',
    page: 'beranda',
    section: '01. Hero — 3 Kartu Solusi & Tombol CTA',
    label: 'Teks Baris Kantor Pusat Hero',
    defaultValue: 'Kantor Pusat: Mangga Dua Raya, Jakarta Utara',
    minChars: 20,
    maxChars: 80,
    suggestedKeywords: ['Jakarta', 'PLTS atap industri Jakarta']
  },
  {
    key: 'home.hero.branchesLink',
    page: 'beranda',
    section: '01. Hero — 3 Kartu Solusi & Tombol CTA',
    label: 'Teks Tautan 14 Cabang Resmi',
    defaultValue: '14 Cabang Resmi →',
    minChars: 10,
    maxChars: 40
  },

  // Hero Bottom 4 Trust Strip
  {
    key: 'home.trust.1Tag',
    page: 'beranda',
    section: '02. Hero — 4 Strip Kepercayaan Bawah',
    label: 'Trust Strip #1 — Label',
    defaultValue: 'Panel Surya Grade A / Tier-1',
    minChars: 12,
    maxChars: 50
  },
  {
    key: 'home.trust.1Title',
    page: 'beranda',
    section: '02. Hero — 4 Strip Kepercayaan Bawah',
    label: 'Trust Strip #1 — Nilai Utama',
    defaultValue: 'Masa Pakai +/- 25 Tahun',
    minChars: 10,
    maxChars: 45
  },
  {
    key: 'home.trust.1Desc',
    page: 'beranda',
    section: '02. Hero — 4 Strip Kepercayaan Bawah',
    label: 'Trust Strip #1 — Penjelasan',
    defaultValue: 'Efisiensi sel Monocrystalline >21,8% dengan jaminan performa jangka panjang.',
    multiline: true,
    minChars: 35,
    maxChars: 130
  },
  {
    key: 'home.trust.2Tag',
    page: 'beranda',
    section: '02. Hero — 4 Strip Kepercayaan Bawah',
    label: 'Trust Strip #2 — Label',
    defaultValue: 'Inverter Tier-1 + Smart App',
    minChars: 12,
    maxChars: 50
  },
  {
    key: 'home.trust.2Title',
    page: 'beranda',
    section: '02. Hero — 4 Strip Kepercayaan Bawah',
    label: 'Trust Strip #2 — Nilai Utama',
    defaultValue: 'Garansi Resmi 5 Tahun',
    minChars: 10,
    maxChars: 45
  },
  {
    key: 'home.trust.2Desc',
    page: 'beranda',
    section: '02. Hero — 4 Strip Kepercayaan Bawah',
    label: 'Trust Strip #2 — Penjelasan',
    defaultValue: 'Dilengkapi real-time monitoring produksi kWh & penghematan via Smartphone.',
    multiline: true,
    minChars: 35,
    maxChars: 130
  },
  {
    key: 'home.trust.3Tag',
    page: 'beranda',
    section: '02. Hero — 4 Strip Kepercayaan Bawah',
    label: 'Trust Strip #3 — Label',
    defaultValue: 'Kabel & Proteksi Standar PLTS',
    minChars: 12,
    maxChars: 50
  },
  {
    key: 'home.trust.3Title',
    page: 'beranda',
    section: '02. Hero — 4 Strip Kepercayaan Bawah',
    label: 'Trust Strip #3 — Nilai Utama',
    defaultValue: 'Keamanan Listrik AC/DC Berlapis',
    minChars: 10,
    maxChars: 45
  },
  {
    key: 'home.trust.3Desc',
    page: 'beranda',
    section: '02. Hero — 4 Strip Kepercayaan Bawah',
    label: 'Trust Strip #3 — Penjelasan',
    defaultValue: 'Kabel khusus XLPO tahan cuaca ekstrem + SPD anti-petir, DC MCB & Fuse.',
    multiline: true,
    minChars: 35,
    maxChars: 130
  },
  {
    key: 'home.trust.4Tag',
    page: 'beranda',
    section: '02. Hero — 4 Strip Kepercayaan Bawah',
    label: 'Trust Strip #4 — Label',
    defaultValue: 'Jaringan Purna Jual Nasional',
    minChars: 12,
    maxChars: 50
  },
  {
    key: 'home.trust.4Title',
    page: 'beranda',
    section: '02. Hero — 4 Strip Kepercayaan Bawah',
    label: 'Trust Strip #4 — Nilai Utama',
    defaultValue: '263 Titik Servis & 14 Cabang',
    minChars: 10,
    maxChars: 45
  },
  {
    key: 'home.trust.4Desc',
    page: 'beranda',
    section: '02. Hero — 4 Strip Kepercayaan Bawah',
    label: 'Trust Strip #4 — Penjelasan',
    defaultValue: 'Reputasi PT. Primalayan Citra Mandiri sejak 2008 (Mitra Canon, Lenovo, ASUS, MSI).',
    multiline: true,
    minChars: 35,
    maxChars: 130
  },

  // Beranda Section 01: Simulasi Energi
  {
    key: 'home.sim.kicker',
    page: 'beranda',
    section: '03. Bagian Simulasi Cara Kerja PLTS',
    label: 'Label Kicker Simulasi',
    defaultValue: '01. Animasi Interaktif Cara Kerja PLTS (Matahari ➔ Panel ➔ Inverter ➔ Rumah)',
    minChars: 20,
    maxChars: 100
  },
  {
    key: 'home.sim.title',
    page: 'beranda',
    section: '03. Bagian Simulasi Cara Kerja PLTS',
    label: 'Judul Utama Bagian Simulasi',
    defaultValue: 'Lihat Bagaimana Sinar Matahari Menyalakan Rumah & Gedung Anda',
    minChars: 25,
    maxChars: 95,
    suggestedKeywords: ['PLTS', 'Panel Surya']
  },
  {
    key: 'home.sim.subtitle',
    page: 'beranda',
    section: '03. Bagian Simulasi Cara Kerja PLTS',
    label: 'Deskripsi Bagian Simulasi',
    defaultValue:
      'Geser waktu penyinaran matahari dari pukul 06:00 pagi hingga malam hari, ubah kondisi cuaca, atau pilih tipe sistem (On-Grid, Hybrid, Off-Grid) untuk melihat animasi aliran listrik dari panel surya secara langsung.',
    multiline: true,
    minChars: 60,
    maxChars: 260
  },

  // Beranda Section 02: Spesifikasi Produk
  {
    key: 'home.specs.kicker',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Label Kicker Spesifikasi',
    defaultValue: '02. Spesifikasi Produk Resmi Prima Solar Energi',
    minChars: 20,
    maxChars: 80
  },
  {
    key: 'home.specs.title',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Judul Utama Bagian Spesifikasi',
    defaultValue: 'Komponen Grade A / Tier-1 dengan Proteksi Kelistrikan Terbaik',
    minChars: 25,
    maxChars: 95
  },
  {
    key: 'home.specs.intro',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Teks Pengantar Sisi Kanan',
    defaultValue:
      'Klik pada setiap komponen di bawah ini untuk melihat visualisasi animasi aliran proteksi dari panel surya hingga ke smartphone Anda.',
    multiline: true,
    minChars: 40,
    maxChars: 180
  },
  {
    key: 'home.specs.1Title',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Spesifikasi #01 — Judul',
    defaultValue: 'Panel Surya Grade A / Tier-1 (+/- 25 Tahun)',
    minChars: 20,
    maxChars: 75
  },
  {
    key: 'home.specs.1Badge',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Spesifikasi #01 — Badge',
    defaultValue: 'Masa Pakai +/- 25 Tahun',
    minChars: 10,
    maxChars: 45
  },
  {
    key: 'home.specs.1Desc',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Spesifikasi #01 — Deskripsi',
    defaultValue:
      'Menggunakan panel surya Grade A / Tier-1 dengan kualitas terbaik sehingga waktu penggunaan bisa mencapai +/- 25 tahun dengan efisiensi penyerapan sinar matahari tertinggi.',
    multiline: true,
    minChars: 50,
    maxChars: 220
  },
  {
    key: 'home.specs.1Metrics',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Spesifikasi #01 — Parameter Teknis',
    defaultValue: 'Efisiensi Sel > 21,8% · Degradasi < 0,4%/Tahun',
    minChars: 20,
    maxChars: 90
  },
  {
    key: 'home.specs.2Title',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Spesifikasi #02 — Judul',
    defaultValue: 'Inverter Tier-1 Garansi 5 Tahun + App Monitoring',
    minChars: 20,
    maxChars: 75
  },
  {
    key: 'home.specs.2Badge',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Spesifikasi #02 — Badge',
    defaultValue: 'Garansi 5 Thn + Monitoring HP',
    minChars: 10,
    maxChars: 45
  },
  {
    key: 'home.specs.2Desc',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Spesifikasi #02 — Deskripsi',
    defaultValue:
      'Menggunakan inverter Tier-1 dengan garansi resmi 5 tahun yang dilengkapi fitur real-time monitoring via smartphone (iOS & Android) untuk memantau produksi listrik setiap detik.',
    multiline: true,
    minChars: 50,
    maxChars: 220
  },
  {
    key: 'home.specs.2Metrics',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Spesifikasi #02 — Parameter Teknis',
    defaultValue: 'Efisiensi Konversi 98,6% · Pantau Live dari Smartphone',
    minChars: 20,
    maxChars: 90
  },
  {
    key: 'home.specs.3Title',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Spesifikasi #03 — Judul',
    defaultValue: 'Kabel Khusus PLTS Awet & Berumur Panjang',
    minChars: 20,
    maxChars: 75
  },
  {
    key: 'home.specs.3Badge',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Spesifikasi #03 — Badge',
    defaultValue: 'Kabel Khusus Tahan Cuaca',
    minChars: 10,
    maxChars: 45
  },
  {
    key: 'home.specs.3Desc',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Spesifikasi #03 — Deskripsi',
    defaultValue:
      'Menggunakan kabel khusus untuk PLTS (Double Insulated XLPO Solar Cable tahan UV & suhu ekstrem) sehingga awet, tidak mudah getas, dan masa pemakaian jauh lebih panjang.',
    multiline: true,
    minChars: 50,
    maxChars: 220
  },
  {
    key: 'home.specs.3Metrics',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Spesifikasi #03 — Parameter Teknis',
    defaultValue: 'TUV Certified Solar Cable · Konektor MC4 IP68 Kedap Air',
    minChars: 20,
    maxChars: 90
  },
  {
    key: 'home.specs.4Title',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Spesifikasi #04 — Judul',
    defaultValue: 'Alat Pengaman Kelistrikan Memadai & Terjamin',
    minChars: 20,
    maxChars: 75
  },
  {
    key: 'home.specs.4Badge',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Spesifikasi #04 — Badge',
    defaultValue: 'Keamanan Berlapis AC/DC',
    minChars: 10,
    maxChars: 45
  },
  {
    key: 'home.specs.4Desc',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Spesifikasi #04 — Deskripsi',
    defaultValue:
      'Dilengkapi dengan alat pengaman kelistrikan yang memadai (AC/DC Surge Protection Device anti-petir, DC MCB, DC Fuse, dan grounding standar) sehingga keamanan bangunan lebih terjamin.',
    multiline: true,
    minChars: 50,
    maxChars: 220
  },
  {
    key: 'home.specs.4Metrics',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Spesifikasi #04 — Parameter Teknis',
    defaultValue: 'Proteksi Petir SPD + Anti-Islanding Otomatis',
    minChars: 20,
    maxChars: 90
  },
  {
    key: 'home.specs.diagramLabel',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Label Atas Diagram Animasi',
    defaultValue: 'DIAGRAM ANIMASI KOMPONEN PLTS',
    minChars: 12,
    maxChars: 55
  },
  {
    key: 'home.specs.diagramCta',
    page: 'beranda',
    section: '04. Bagian Spesifikasi Produk Tier-1',
    label: 'Teks Tombol Brosur Diagram',
    defaultValue: 'Lihat Brosur Spesifikasi',
    minChars: 10,
    maxChars: 45
  },

  // Beranda Section 03: Kalkulator ROI
  {
    key: 'home.calc.kicker',
    page: 'beranda',
    section: '05. Bagian Kalkulator ROI & Penghematan',
    label: 'Label Kicker Kalkulator ROI',
    defaultValue: '03. Simulasi Keuntungan & Kalkulator ROI PLTS',
    minChars: 20,
    maxChars: 80
  },
  {
    key: 'home.calc.title',
    page: 'beranda',
    section: '05. Bagian Kalkulator ROI & Penghematan',
    label: 'Judul Bagian Kalkulator ROI',
    defaultValue: 'Hitung Estimasi Penghematan Listrik & Balik Modal (ROI) Anda',
    minChars: 25,
    maxChars: 95,
    suggestedKeywords: ['ROI investasi PLTS', 'Cara Menghitung ROI PLTS']
  },
  {
    key: 'home.calc.subtitle',
    page: 'beranda',
    section: '05. Bagian Kalkulator ROI & Penghematan',
    label: 'Deskripsi Bagian Kalkulator ROI',
    defaultValue:
      'Masukkan tagihan listrik bulanan Anda, pilih cabang kota terdekat, dan lihat berapa juta Rupiah yang Anda hemat setiap tahunnya bersama Prima Solar Energi.',
    multiline: true,
    minChars: 50,
    maxChars: 220
  },

  // Beranda Section 04: Testimoni
  {
    key: 'home.testi.kicker',
    page: 'beranda',
    section: '06. Bagian Testimoni Pelanggan',
    label: 'Label Kicker Testimoni',
    defaultValue: 'Suara Pelanggan & Bukti Penghematan Nyata',
    minChars: 20,
    maxChars: 75
  },
  {
    key: 'home.testi.title',
    page: 'beranda',
    section: '06. Bagian Testimoni Pelanggan',
    label: 'Judul Utama Bagian Testimoni',
    defaultValue: 'Testimoni Klien Rumah Tangga, Komersial & Industri di Seluruh Indonesia',
    minChars: 25,
    maxChars: 100
  },
  {
    key: 'home.testi.subtitle',
    page: 'beranda',
    section: '06. Bagian Testimoni Pelanggan',
    label: 'Deskripsi Bagian Testimoni',
    defaultValue:
      'Simak pengalaman nyata para pemilik hunian, manajemen gedung, dan direktur pabrik setelah beralih ke PLTS Grade A / Tier-1 bersama Prima Solar Energi (PT. Primalayan Citra Mandiri).',
    multiline: true,
    minChars: 50,
    maxChars: 240
  },
  {
    key: 'home.testi.ratingNote',
    page: 'beranda',
    section: '06. Bagian Testimoni Pelanggan',
    label: 'Keterangan Kotak Rating',
    defaultValue: 'Berdasarkan proyek terpasang di 14 cabang resmi',
    minChars: 15,
    maxChars: 80
  },

  // Beranda Section 04A/B/C: Pusat Edukasi SEO & GEO
  {
    key: 'home.geo.sectorKicker',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Label Kicker Sektor Target Market',
    defaultValue: '04A. Solusi Berdasarkan Target Sektor & Kebutuhan Bisnis (B2B · B2C · B2G)',
    minChars: 20,
    maxChars: 100
  },
  {
    key: 'home.geo.sectorTitle',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Judul Utama Sektor Target Market',
    defaultValue: 'Vendor & Kontraktor PLTS Indonesia untuk Pabrik, Komersial, Rumah & Instansi',
    minChars: 25,
    maxChars: 105,
    suggestedKeywords: ['Vendor PLTS Indonesia', 'Kontraktor PLTS']
  },
  {
    key: 'home.geo.sectorSubtitle',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Deskripsi Sektor Target Market',
    defaultValue:
      'Sebagai Perusahaan PLTS Indonesia terpercaya sejak 2008, Prima Solar Energi menyediakan jasa instalasi PLTS dan ESG energy solutions yang disesuaikan dengan profil beban listrik setiap sektor.',
    multiline: true,
    minChars: 60,
    maxChars: 260,
    suggestedKeywords: ['Perusahaan PLTS Indonesia', 'Jasa Instalasi PLTS', 'ESG energy solutions']
  },
  {
    key: 'home.geo.sectorIndTitle',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Sektor Industri — Judul',
    defaultValue: 'PLTS untuk Industri, PLTS Atap Pabrik & Kawasan Industri',
    minChars: 25,
    maxChars: 95,
    suggestedKeywords: ['PLTS untuk industri', 'PLTS atap pabrik', 'PLTS untuk kawasan industri']
  },
  {
    key: 'home.geo.sectorIndSubtitle',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Sektor Industri — Subjudul',
    defaultValue:
      'Vendor PLTS untuk kawasan industri & jasa EPC PLTS Indonesia dengan fokus penghematan listrik pabrik, renewable energy untuk manufaktur, dan ESG energy solutions.',
    multiline: true,
    minChars: 60,
    maxChars: 220,
    suggestedKeywords: ['renewable energy untuk manufaktur', 'jasa EPC PLTS Indonesia']
  },
  {
    key: 'home.geo.sectorIndDesc',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Sektor Industri — Deskripsi Lengkap',
    defaultValue:
      'Solusi Penjual PLTS terpercaya untuk solar panel untuk industri dan perusahaan solar panel untuk manufaktur—termasuk PLTS atap industri Jakarta, PLTS industri Jawa Barat (Cikarang, Karawang, Bekasi), PLTS kebun sawit, PLTS Gudang, dan warehouse. Tim ahli PLTS kami menangani survey PLTS, analisa teknis PLTS, perencanaan PLTS, desain PLTS, Perijinan PLTS resmi (SLO/NIDI), suku cadang PLTS, perawatan PLTS & O&M PLTS untuk menekan biaya PLTS untuk industri.',
    multiline: true,
    minChars: 100,
    maxChars: 540
  },
  {
    key: 'home.geo.sectorComTitle',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Sektor Komersial — Judul',
    defaultValue: 'PLTS untuk Gedung Perkantoran, Mall, Hotel, Villa, Gudang & Rumah Sakit',
    minChars: 25,
    maxChars: 100,
    suggestedKeywords: ['PLTS untuk gedung perkantoran', 'PLTS untuk hotel', 'PLTS untuk rumah sakit']
  },
  {
    key: 'home.geo.sectorComSubtitle',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Sektor Komersial — Subjudul',
    defaultValue:
      'Solusi Green Building, Green Building Indonesia & Commercial Solar Installation untuk efisiensi beban AC chiller siang hari.',
    multiline: true,
    minChars: 50,
    maxChars: 200
  },
  {
    key: 'home.geo.sectorComDesc',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Sektor Komersial — Deskripsi Lengkap',
    defaultValue:
      'Dirancang khusus untuk PLTS untuk gedung perkantoran, solar panel untuk mall, PLTS untuk hotel, PLTS untuk villa, PLTS untuk rumah sakit, PLTS rooftop pabrik makanan dan minuman, PLTS untuk pabrik tekstil, PLTS industri manufaktur otomotif, PLTS untuk pabrik plastik, PLTS untuk cold storage dan industri logistik, serta PLTS rooftop gudang dan kawasan industri dengan pilihan PLTS ongrid, PLTS Hybrid, maupun PLIS Offgrid.',
    multiline: true,
    minChars: 100,
    maxChars: 540
  },
  {
    key: 'home.geo.sectorResTitle',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Sektor Residensial — Judul',
    defaultValue: 'PLTS Rumah, Solar Panel Rumah & PLTS Atap Rumah Modern',
    minChars: 25,
    maxChars: 95,
    suggestedKeywords: ['PLTS rumah', 'Solar panel rumah', 'PLTS atap rumah']
  },
  {
    key: 'home.geo.sectorResSubtitle',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Sektor Residensial — Subjudul',
    defaultValue:
      'Harga panel surya rumah transparan dengan instalasi solar panel rumah bebas bocor, bebas mati lampu & garansi +/- 25 tahun.',
    multiline: true,
    minChars: 50,
    maxChars: 200
  },
  {
    key: 'home.geo.sectorResDesc',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Sektor Residensial — Deskripsi Lengkap',
    defaultValue:
      'Bebas menyalakan AC, pompa kolam, hingga pengisian daya kendaraan listrik (EV) di siang hari tanpa khawatir lonjakan tagihan PLN. Instalasi solar panel rumah dan PLTS untuk villa dari Prima Solar Energi menggunakan kabel khusus XLPO dan proteksi kelistrikan lengkap yang aman untuk keluarga.',
    multiline: true,
    minChars: 80,
    maxChars: 420
  },
  {
    key: 'home.geo.sectorGovTitle',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Sektor Pemerintah — Judul',
    defaultValue: 'PLTS untuk Instansi Pemerintah, Sekolah & Energi Terbarukan Indonesia',
    minChars: 25,
    maxChars: 100,
    suggestedKeywords: ['PLTS untuk instansi pemerintah', 'PLTS untuk sekolah', 'Energi terbarukan Indonesia']
  },
  {
    key: 'home.geo.sectorGovSubtitle',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Sektor Pemerintah — Subjudul',
    defaultValue:
      'EPC PLTS resmi & kontraktor PLTS bersertifikasi ISO 9001:2015 dengan jaminan PLTS legal (SLO/NIDI) untuk sektor publik & BUMN.',
    multiline: true,
    minChars: 50,
    maxChars: 200
  },
  {
    key: 'home.geo.sectorGovDesc',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Sektor Pemerintah — Deskripsi Lengkap',
    defaultValue:
      'Sebagai perusahaan PLTS Indonesia berpengalaman sejak 2008, kami melayani pengadaan dan jasa instalasi PLTS untuk instansi pemerintah, PLTS untuk sekolah/universitas, fasilitas kesehatan daerah, hingga PLTS untuk kawasan industri guna mempercepat bauran energi terbarukan Indonesia.',
    multiline: true,
    minChars: 80,
    maxChars: 420
  },
  {
    key: 'home.geo.esgBoxTitle',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Kotak ESG B2B — Judul',
    defaultValue: 'SOLUSI ENERGI TERBARUKAN & DEKARBONISASI B2B',
    minChars: 20,
    maxChars: 75
  },
  {
    key: 'home.geo.esgBoxDesc',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Kotak ESG B2B — Deskripsi',
    defaultValue:
      'Melayani corporate renewable energy, commercial solar installation, industrial solar system, ESG energy solutions, dan carbon reduction solutions bagi perusahaan manufaktur, perkantoran, serta kawasan industri di Indonesia.',
    multiline: true,
    minChars: 70,
    maxChars: 280
  },
  {
    key: 'home.geo.guidesKicker',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Label Kicker Pusat Panduan & Artikel',
    defaultValue: '04B. Pusat Pengetahuan & Panduan Resmi PLTS Indonesia',
    minChars: 20,
    maxChars: 80
  },
  {
    key: 'home.geo.guidesTitle',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Judul Pusat Panduan & Artikel',
    defaultValue: '8 Topik Panduan Industri, ROI, Regulasi & Dekarbonisasi PLTS',
    minChars: 25,
    maxChars: 95
  },
  {
    key: 'home.geo.guidesSubtitle',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Deskripsi Pusat Panduan & Artikel',
    defaultValue:
      'Dilengkapi data kapasitas (kWp), produksi energi (kWh), perhitungan biaya pemasangan PLTS industri, dan angka reduksi karbon (CO₂).',
    multiline: true,
    minChars: 45,
    maxChars: 200
  },
  {
    key: 'home.geo.faqKicker',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Label Kicker FAQ Schema Beranda',
    defaultValue: '04C. Q&A Lengkap PLTS (Schema.org FAQPage)',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'home.geo.faqTitle',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Judul FAQ Schema Beranda',
    defaultValue: 'Pertanyaan Kunci Biaya, ROI, Regulasi & Cara Kerja PLTS',
    minChars: 25,
    maxChars: 95
  },
  {
    key: 'home.geo.faqSubtitle',
    page: 'beranda',
    section: '07. Bagian Sektor Target Market & Edukasi SEO/GEO',
    label: 'Deskripsi FAQ Schema Beranda',
    defaultValue: 'Jawaban terstruktur berbasis data riil proyek residensial hingga industri di Indonesia.',
    multiline: true,
    minChars: 35,
    maxChars: 160
  },

  // Beranda Section 05, 06, 07: Video, Brand, Business Portfolio
  {
    key: 'home.video.kicker',
    page: 'beranda',
    section: '08. Bagian Video, Brand & Portofolio Beranda',
    label: 'Video Unggulan — Label Kicker',
    defaultValue: '05. Video Unggulan Prima Solar Energi',
    minChars: 15,
    maxChars: 70
  },
  {
    key: 'home.video.title',
    page: 'beranda',
    section: '08. Bagian Video, Brand & Portofolio Beranda',
    label: 'Video Unggulan — Judul Utama',
    defaultValue: 'Save Our Earth, Save Our Life — Energi Bersih Masa Depan',
    minChars: 20,
    maxChars: 95
  },
  {
    key: 'home.video.cta',
    page: 'beranda',
    section: '08. Bagian Video, Brand & Portofolio Beranda',
    label: 'Video Unggulan — Teks Tombol Galeri',
    defaultValue: 'Buka Halaman Galeri Video Lengkap',
    minChars: 12,
    maxChars: 55
  },
  {
    key: 'home.brands.kicker',
    page: 'beranda',
    section: '08. Bagian Video, Brand & Portofolio Beranda',
    label: 'Brand Portofolio — Label Kicker',
    defaultValue: '06. Brand Portofolio & Ekosistem Kepercayaan',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'home.brands.title',
    page: 'beranda',
    section: '08. Bagian Video, Brand & Portofolio Beranda',
    label: 'Brand Portofolio — Judul Utama',
    defaultValue: 'Dipercaya oleh Brand Global Terkemuka Sejak 2008',
    minChars: 20,
    maxChars: 95
  },
  {
    key: 'home.brands.subtitle',
    page: 'beranda',
    section: '08. Bagian Video, Brand & Portofolio Beranda',
    label: 'Brand Portofolio — Deskripsi',
    defaultValue:
      'PT. Primalayan Citra Mandiri memiliki reputasi terbaik dalam menangani layanan purna jual resmi brand elektronik dunia serta bermitra dengan manufaktur komponen PLTS Tier-1.',
    multiline: true,
    minChars: 60,
    maxChars: 240
  },
  {
    key: 'home.portfolio.kicker',
    page: 'beranda',
    section: '08. Bagian Video, Brand & Portofolio Beranda',
    label: 'Business Portfolio — Label Kicker',
    defaultValue: '07. Business Portfolio & Proyek Terpasang',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'home.portfolio.title',
    page: 'beranda',
    section: '08. Bagian Video, Brand & Portofolio Beranda',
    label: 'Business Portfolio — Judul Utama',
    defaultValue: 'Dokumentasi Instalasi PLTS Residensial, Komersial & Industri',
    minChars: 25,
    maxChars: 95
  },
  {
    key: 'home.portfolio.ctaGallery',
    page: 'beranda',
    section: '08. Bagian Video, Brand & Portofolio Beranda',
    label: 'Business Portfolio — Tombol Galeri',
    defaultValue: 'Lihat Semua Galeri Kegiatan (8+ Dokumentasi)',
    minChars: 15,
    maxChars: 65
  },
  {
    key: 'home.portfolio.ctaServices',
    page: 'beranda',
    section: '08. Bagian Video, Brand & Portofolio Beranda',
    label: 'Business Portfolio — Tombol Pelayanan',
    defaultValue: 'Detail Pelayanan Kami',
    minChars: 10,
    maxChars: 45
  },

  // =========================================================================
  // 2. HALAMAN TENTANG KAMI
  // =========================================================================
  {
    key: 'about.header.badge',
    page: 'tentang-kami',
    section: '01. Header & Metrik Tentang Kami',
    label: 'Badge Atas Halaman Tentang Kami',
    defaultValue: 'Tentang Kami · Ahli PLTS & EPC PLTS Resmi · ISO 9001:2015 Certified',
    minChars: 20,
    maxChars: 100
  },
  {
    key: 'about.header.title',
    page: 'tentang-kami',
    section: '01. Header & Metrik Tentang Kami',
    label: 'Judul Utama (H1) Tentang Kami',
    defaultValue: 'Perusahaan PLTS Indonesia Sejak 2008 dengan 263 Jaringan After Sales PLTS',
    minChars: 25,
    maxChars: 100,
    suggestedKeywords: ['Perusahaan PLTS Indonesia', 'After sales PLTS']
  },
  {
    key: 'about.metric1.label',
    page: 'tentang-kami',
    section: '01. Header & Metrik Tentang Kami',
    label: 'Metrik #1 — Label',
    defaultValue: 'Tahun Berdiri',
    minChars: 5,
    maxChars: 35
  },
  {
    key: 'about.metric1.value',
    page: 'tentang-kami',
    section: '01. Header & Metrik Tentang Kami',
    label: 'Metrik #1 — Nilai',
    defaultValue: 'Sejak 2008',
    minChars: 4,
    maxChars: 30
  },
  {
    key: 'about.metric1.subtext',
    page: 'tentang-kami',
    section: '01. Header & Metrik Tentang Kami',
    label: 'Metrik #1 — Subteks',
    defaultValue: '> 14–18 Tahun Pengalaman',
    minChars: 8,
    maxChars: 45
  },
  {
    key: 'about.metric2.label',
    page: 'tentang-kami',
    section: '01. Header & Metrik Tentang Kami',
    label: 'Metrik #2 — Label',
    defaultValue: 'Jaringan Servis',
    minChars: 5,
    maxChars: 35
  },
  {
    key: 'about.metric2.value',
    page: 'tentang-kami',
    section: '01. Header & Metrik Tentang Kami',
    label: 'Metrik #2 — Nilai',
    defaultValue: '263 Titik',
    minChars: 4,
    maxChars: 30
  },
  {
    key: 'about.metric2.subtext',
    page: 'tentang-kami',
    section: '01. Header & Metrik Tentang Kami',
    label: 'Metrik #2 — Subteks',
    defaultValue: 'Authorized Service Point',
    minChars: 8,
    maxChars: 45
  },
  {
    key: 'about.metric3.label',
    page: 'tentang-kami',
    section: '01. Header & Metrik Tentang Kami',
    label: 'Metrik #3 — Label',
    defaultValue: 'Standar Mutu',
    minChars: 5,
    maxChars: 35
  },
  {
    key: 'about.metric3.value',
    page: 'tentang-kami',
    section: '01. Header & Metrik Tentang Kami',
    label: 'Metrik #3 — Nilai',
    defaultValue: 'ISO 9001:2015',
    minChars: 4,
    maxChars: 30
  },
  {
    key: 'about.metric3.subtext',
    page: 'tentang-kami',
    section: '01. Header & Metrik Tentang Kami',
    label: 'Metrik #3 — Subteks',
    defaultValue: 'Kepuasan Pelanggan Terjamin',
    minChars: 8,
    maxChars: 45
  },
  {
    key: 'about.metric4.label',
    page: 'tentang-kami',
    section: '01. Header & Metrik Tentang Kami',
    label: 'Metrik #4 — Label',
    defaultValue: 'Cabang PLTS',
    minChars: 5,
    maxChars: 35
  },
  {
    key: 'about.metric4.value',
    page: 'tentang-kami',
    section: '01. Header & Metrik Tentang Kami',
    label: 'Metrik #4 — Nilai',
    defaultValue: '14+ Kota',
    minChars: 4,
    maxChars: 30
  },
  {
    key: 'about.metric4.subtext',
    page: 'tentang-kami',
    section: '01. Header & Metrik Tentang Kami',
    label: 'Metrik #4 — Subteks',
    defaultValue: 'Seluruh Indonesia',
    minChars: 8,
    maxChars: 45
  },

  // Tentang Kami — Section 01 Sejarah & Milestones
  {
    key: 'about.history.kicker',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Label Kicker Sejarah',
    defaultValue: '01. Sejarah & Dedikasi PT. Primalayan Citra Mandiri',
    minChars: 15,
    maxChars: 80
  },
  {
    key: 'about.history.title',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Judul Bagian Sejarah',
    defaultValue: 'Dari Pemimpin Layanan Purna Jual Nasional Menuju Pelopor Energi Surya Bersih',
    minChars: 25,
    maxChars: 105
  },
  {
    key: 'about.history.p1',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Paragraf Sejarah #1',
    defaultValue:
      'Berdiri sejak tahun 2008 sebagai perusahaan after sales service resmi untuk berbagai produk elektronik terkemuka seperti Canon, Lenovo, Asus, MSI dan brand global lainnya, PT. Primalayan Citra Mandiri telah melayani puluhan ribu pelanggan setiap tahunnya.',
    multiline: true,
    minChars: 80,
    maxChars: 360
  },
  {
    key: 'about.history.p2',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Paragraf Sejarah #2',
    defaultValue:
      'Saat ini kami mengembangkan lini bisnis baru Prima Solar Energi yang memasarkan produk Pembangkit Listrik Tenaga Surya (PLTS) untuk berbagai keperluan — baik hunian rumah tangga, perkantoran komersial, maupun fasilitas industri — yang dapat disesuaikan sepenuhnya sesuai kebutuhan pelanggan.',
    multiline: true,
    minChars: 80,
    maxChars: 360
  },
  {
    key: 'about.iso.title',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Kotak ISO — Judul',
    defaultValue: 'KOMITMEN MUTU ISO 9001:2015 CERTIFIED',
    minChars: 15,
    maxChars: 65
  },
  {
    key: 'about.iso.desc',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Kotak ISO — Deskripsi',
    defaultValue:
      'Kami mengantongi sertifikasi ISO 9001:2015 terkait kepuasan pelanggan sebagai bukti nyata komitmen perusahaan dalam menjaga kualitas produk, kerapian instalasi, serta kecepatan layanan purna jual.',
    multiline: true,
    minChars: 60,
    maxChars: 280
  },
  {
    key: 'about.timeline.kicker',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Timeline — Label Kicker',
    defaultValue: 'ANIMASI JEJAK LANGKAH PERUSAHAAN',
    minChars: 15,
    maxChars: 60
  },
  {
    key: 'about.timeline.title',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Timeline — Judul',
    defaultValue: 'Klik Tahun untuk Melihat Tonggak Sejarah Kami',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'about.milestone1.title',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Tonggak 2008 — Judul',
    defaultValue: 'Pendirian PT. Primalayan Citra Mandiri',
    minChars: 15,
    maxChars: 80
  },
  {
    key: 'about.milestone1.summary',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Tonggak 2008 — Ringkasan',
    defaultValue:
      'Berdiri resmi pada tahun 2008 sebagai perusahaan penyedia layanan purna jual (Authorized After-Sales Service) terkemuka di Indonesia di bawah ekosistem Datascrip Group.',
    multiline: true,
    minChars: 50,
    maxChars: 240
  },
  {
    key: 'about.milestone2.title',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Tonggak 2013 — Judul',
    defaultValue: 'Dipercaya Brand Teknologi Global (Canon, Lenovo, Asus, MSI)',
    minChars: 15,
    maxChars: 85
  },
  {
    key: 'about.milestone2.summary',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Tonggak 2013 — Ringkasan',
    defaultValue:
      'Memperluas jaringan pusat servis resmi di berbagai provinsi Indonesia dan dipercaya menangani produk dari brand global terbaik seperti Canon, Lenovo, Asus, dan MSI.',
    multiline: true,
    minChars: 50,
    maxChars: 240
  },
  {
    key: 'about.milestone3.title',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Tonggak 2018 — Judul',
    defaultValue: 'Sertifikasi Manajemen Mutu Internasional ISO 9001:2015',
    minChars: 15,
    maxChars: 85
  },
  {
    key: 'about.milestone3.summary',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Tonggak 2018 — Ringkasan',
    defaultValue:
      'Meraih sertifikasi ISO 9001:2015 terkait kepuasan pelanggan dan standar operasional mutu sebagai bukti komitmen perusahaan dalam menjaga kualitas layanan teknis.',
    multiline: true,
    minChars: 50,
    maxChars: 240
  },
  {
    key: 'about.milestone4.title',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Tonggak 2021 — Judul',
    defaultValue: 'Ekspansi 263 Authorized Service Point & Lini Bisnis Prima Solar Energi',
    minChars: 15,
    maxChars: 95
  },
  {
    key: 'about.milestone4.summary',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Tonggak 2021 — Ringkasan',
    defaultValue:
      'Mengembangkan lini bisnis baru Prima Solar Energi untuk memasarkan dan menginstalasi produk Pembangkit Listrik Tenaga Surya (PLTS) On-Grid, Off-Grid, dan Hybrid di seluruh Indonesia.',
    multiline: true,
    minChars: 50,
    maxChars: 260
  },
  {
    key: 'about.milestone5.title',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Tonggak Kini — Judul',
    defaultValue: 'Ahli PLTS & Mitra EPC PLTS Resmi Grade A / Tier-1 di Indonesia',
    minChars: 15,
    maxChars: 95
  },
  {
    key: 'about.milestone5.summary',
    page: 'tentang-kami',
    section: '02. Sejarah, Komitmen ISO & 5 Tonggak Perjalanan',
    label: 'Tonggak Kini — Ringkasan',
    defaultValue:
      'Menghadirkan solusi PLTS legal dengan panel surya Grade A (+/- 25 tahun), inverter Tier-1 bergaransi 5 tahun + monitoring smartphone, kabel khusus PLTS, dan proteksi kelistrikan memadai.',
    multiline: true,
    minChars: 50,
    maxChars: 260
  },

  // Tentang Kami — Section 02 Tim Ahli
  {
    key: 'about.team.kicker',
    page: 'tentang-kami',
    section: '03. Tim Ahli & Divisi Engineering',
    label: 'Label Kicker Tim Ahli',
    defaultValue: '02. Tim Ahli Prima Solar Energi',
    minChars: 15,
    maxChars: 70
  },
  {
    key: 'about.team.title',
    page: 'tentang-kami',
    section: '03. Tim Ahli & Divisi Engineering',
    label: 'Judul Utama Tim Ahli',
    defaultValue: 'Didukung Insinyur & Teknisi Terlatih Bersertifikat di Seluruh Indonesia',
    minChars: 25,
    maxChars: 100
  },
  {
    key: 'about.team.subtitle',
    page: 'tentang-kami',
    section: '03. Tim Ahli & Divisi Engineering',
    label: 'Deskripsi Tim Ahli',
    defaultValue:
      'Keberhasilan investasi PLTS selama 25 tahun sangat ditentukan oleh presisi rekayasa teknik dan kualitas pemasangan. Tim ahli kami mengawal setiap tahap proyek Anda.',
    multiline: true,
    minChars: 50,
    maxChars: 220
  },
  {
    key: 'about.team.1Role',
    page: 'tentang-kami',
    section: '03. Tim Ahli & Divisi Engineering',
    label: 'Divisi #1 — Nama Divisi',
    defaultValue: 'Divisi Perencanaan PLTS & Desain PLTS (PVsyst)',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'about.team.1Title',
    page: 'tentang-kami',
    section: '03. Tim Ahli & Divisi Engineering',
    label: 'Divisi #1 — Judul',
    defaultValue: 'Ahli PLTS & Solar System Design Engineers',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'about.team.1Desc',
    page: 'tentang-kami',
    section: '03. Tim Ahli & Divisi Engineering',
    label: 'Divisi #1 — Deskripsi',
    defaultValue:
      'Menangani konsultasi PLTS, survey PLTS, perencanaan PLTS, dan desain PLTS secara presisi—menghitung orientasi sudut penyinaran matahari serta simulasi produksi kWh dan ROI investasi PLTS yang akurat.',
    multiline: true,
    minChars: 60,
    maxChars: 280
  },
  {
    key: 'about.team.2Role',
    page: 'tentang-kami',
    section: '03. Tim Ahli & Divisi Engineering',
    label: 'Divisi #2 — Nama Divisi',
    defaultValue: 'Divisi Instalasi EPC PLTS Resmi & Konstruksi Atap',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'about.team.2Title',
    page: 'tentang-kami',
    section: '03. Tim Ahli & Divisi Engineering',
    label: 'Divisi #2 — Judul',
    defaultValue: 'Certified Rooftop & Ground-Mounted Technicians',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'about.team.2Desc',
    page: 'tentang-kami',
    section: '03. Tim Ahli & Divisi Engineering',
    label: 'Divisi #2 — Deskripsi',
    defaultValue:
      'Memasang rangka mounting aluminium anodized dan panel surya Grade A tanpa kebocoran pada PLTS atap rumah, PLTS untuk villa, gedung perkantoran, PLTS Gudang, maupun atap pabrik industri.',
    multiline: true,
    minChars: 60,
    maxChars: 280
  },
  {
    key: 'about.team.3Role',
    page: 'tentang-kami',
    section: '03. Tim Ahli & Divisi Engineering',
    label: 'Divisi #3 — Nama Divisi',
    defaultValue: 'Divisi Proteksi, Inverter & PLTS Legal (SLO/NIDI)',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'about.team.3Title',
    page: 'tentang-kami',
    section: '03. Tim Ahli & Divisi Engineering',
    label: 'Divisi #3 — Judul',
    defaultValue: 'Electrical Protection & Smart Grid Specialists',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'about.team.3Desc',
    page: 'tentang-kami',
    section: '03. Tim Ahli & Divisi Engineering',
    label: 'Divisi #3 — Deskripsi',
    defaultValue:
      'Merakit panel pengaman AC/DC (SPD anti-petir, MCB, Fuse), instalasi kabel khusus PLTS, pengurusan PLTS legal (SLO/NIDI), serta integrasi real-time monitoring ke smartphone pelanggan.',
    multiline: true,
    minChars: 60,
    maxChars: 280
  },
  {
    key: 'about.team.4Role',
    page: 'tentang-kami',
    section: '03. Tim Ahli & Divisi Engineering',
    label: 'Divisi #4 — Nama Divisi',
    defaultValue: 'Divisi After Sales PLTS, Maintenance PLTS & O&M PLTS',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'about.team.4Title',
    page: 'tentang-kami',
    section: '03. Tim Ahli & Divisi Engineering',
    label: 'Divisi #4 — Judul',
    defaultValue: '263 Authorized Service Point Network',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'about.team.4Desc',
    page: 'tentang-kami',
    section: '03. Tim Ahli & Divisi Engineering',
    label: 'Divisi #4 — Deskripsi',
    defaultValue:
      'Menjamin layanan after sales PLTS, maintenance PLTS berkala, dan O&M PLTS selama +/- 25 tahun dengan dukungan teknisi terlatih di 14 cabang utama dan 263 titik layanan nasional.',
    multiline: true,
    minChars: 60,
    maxChars: 280
  },

  // Tentang Kami — Section 03 Peta Cabang
  {
    key: 'about.map.kicker',
    page: 'tentang-kami',
    section: '04. Bagian Peta Jaringan Cabang Nasional',
    label: 'Label Kicker Peta Cabang',
    defaultValue: '03. Kantor Cabang & 263 Authorized Service Point Nasional',
    minChars: 15,
    maxChars: 85
  },
  {
    key: 'about.map.title',
    page: 'tentang-kami',
    section: '04. Bagian Peta Jaringan Cabang Nasional',
    label: 'Judul Utama Peta Cabang',
    defaultValue: 'Peta Animasi Jaringan Cabang Prima Solar Energi Se-Indonesia',
    minChars: 20,
    maxChars: 95
  },
  {
    key: 'about.map.subtitle',
    page: 'tentang-kami',
    section: '04. Bagian Peta Jaringan Cabang Nasional',
    label: 'Deskripsi Peta Cabang',
    defaultValue:
      'Klik pada titik kota di peta animasi atau tombol kota di bawah untuk melihat penyinaran matahari lokal (Peak Sun Hours) dan nomor WhatsApp cabang resmi terdekat.',
    multiline: true,
    minChars: 50,
    maxChars: 220
  },
  {
    key: 'about.map.bannerTitle',
    page: 'tentang-kami',
    section: '04. Bagian Peta Jaringan Cabang Nasional',
    label: 'Judul Header Kotak Peta Nusantara',
    defaultValue: 'VISUALISASI SINAR MATAHARI NUSANTARA & 15 TITIK CABANG UTAMA',
    minChars: 20,
    maxChars: 85
  },

  // =========================================================================
  // 3. HALAMAN PELAYANAN KAMI
  // =========================================================================
  {
    key: 'services.header.badge',
    page: 'pelayanan-kami',
    section: '01. Header & Metrik Pelayanan Kami',
    label: 'Badge Atas Pelayanan Kami',
    defaultValue: 'Pelayanan Kami · Jasa Instalasi, Perencanaan, Desain & O&M PLTS',
    minChars: 20,
    maxChars: 95
  },
  {
    key: 'services.header.title',
    page: 'pelayanan-kami',
    section: '01. Header & Metrik Pelayanan Kami',
    label: 'Judul Utama (H1) Pelayanan Kami',
    defaultValue: '5 Jaminan Keunggulan EPC PLTS Resmi & Solusi PLTS Legal Tier-1',
    minChars: 25,
    maxChars: 100,
    suggestedKeywords: ['EPC PLTS resmi', 'PLTS legal']
  },
  {
    key: 'services.header.subtitle',
    page: 'pelayanan-kami',
    section: '01. Header & Metrik Pelayanan Kami',
    label: 'Sub-Judul Header Pelayanan Kami',
    defaultValue:
      'Layanan terpadu dari konsultasi PLTS, survey PLTS, perencanaan PLTS, desain PLTS, instalasi bebas mati lampu (PLTS rumah, PLTS untuk villa, PLTS Gudang, pabrik), hingga after sales PLTS & maintenance PLTS di 263 service point.',
    multiline: true,
    minChars: 80,
    maxChars: 340
  },
  {
    key: 'services.pillars.kicker',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Label Kicker 5 Pilar',
    defaultValue: '01. Mengapa Memilih Kami — Ahli PLTS & Vendor PLTS Indonesia',
    minChars: 20,
    maxChars: 85
  },
  {
    key: 'services.pillars.title',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Judul Utama 5 Pilar',
    defaultValue: 'Lima Pilar Utama Kepercayaan Pelanggan di Seluruh Indonesia',
    minChars: 20,
    maxChars: 95
  },
  {
    key: 'services.pillars.subtitle',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Deskripsi 5 Pilar',
    defaultValue:
      'Memasang PLTS adalah keputusan investasi 25 tahun ke depan. Pastikan Anda memilih Penjual PLTS & EPC PLTS resmi yang menjamin Perijinan PLTS legal, konsultasi & survey PLTS, analisa teknis PLTS presisi, serta ketersediaan suku cadang PLTS, perawatan PLTS, dan maintenance PLTS nyata di kota Anda.',
    multiline: true,
    minChars: 70,
    maxChars: 340
  },
  {
    key: 'services.pillar1.title',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Pilar #01 — Judul',
    defaultValue: 'REPUTASI TERBAIK & AHLI PLTS',
    minChars: 12,
    maxChars: 65
  },
  {
    key: 'services.pillar1.subtitle',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Pilar #01 — Subjudul',
    defaultValue: 'EPC PLTS Resmi & Dipercaya Brand Global di Indonesia',
    minChars: 15,
    maxChars: 80
  },
  {
    key: 'services.pillar1.desc',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Pilar #01 — Deskripsi',
    defaultValue:
      'Sebagai ahli PLTS & EPC PLTS resmi, kami dipercaya menangani brand terbaik (Canon, Lenovo, Asus, MSI, serta panel surya Tier-1) untuk PLTS untuk pabrik, PLTS Gudang, green building, hingga PLTS untuk villa dan rumah.',
    multiline: true,
    minChars: 60,
    maxChars: 280
  },
  {
    key: 'services.pillar2.title',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Pilar #02 — Judul',
    defaultValue: 'AFTER SALES PLTS, MAINTENANCE & O&M PLTS',
    minChars: 12,
    maxChars: 65
  },
  {
    key: 'services.pillar2.subtitle',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Pilar #02 — Subjudul',
    defaultValue: '263 Authorized Service Point di Seluruh Indonesia',
    minChars: 15,
    maxChars: 80
  },
  {
    key: 'services.pillar2.desc',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Pilar #02 — Deskripsi',
    defaultValue:
      'Dengan 263 authorized service point di seluruh Indonesia, kami menjamin layanan after sales PLTS, maintenance PLTS berkala, dan O&M PLTS terbaik yang murah, mudah, cepat, dan berkualitas.',
    multiline: true,
    minChars: 60,
    maxChars: 280
  },
  {
    key: 'services.pillar3.title',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Pilar #03 — Judul',
    defaultValue: 'PERENCANAAN, DESAIN & SURVEY PLTS',
    minChars: 12,
    maxChars: 65
  },
  {
    key: 'services.pillar3.subtitle',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Pilar #03 — Subjudul',
    defaultValue: 'Berdiri Sejak 2008 Melayani Puluhan Ribu Pelanggan',
    minChars: 15,
    maxChars: 80
  },
  {
    key: 'services.pillar3.desc',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Pilar #03 — Deskripsi',
    defaultValue:
      'Dimulai dari konsultasi PLTS, survey PLTS lokasi, perencanaan PLTS, hingga desain PLTS presisi (On-Grid hemat tagihan maupun Hybrid bebas mati lampu) untuk kepuasan jangka panjang.',
    multiline: true,
    minChars: 60,
    maxChars: 280
  },
  {
    key: 'services.pillar4.title',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Pilar #04 — Judul',
    defaultValue: 'ISO 9001:2015 CERTIFIED',
    minChars: 12,
    maxChars: 65
  },
  {
    key: 'services.pillar4.subtitle',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Pilar #04 — Subjudul',
    defaultValue: 'Komitmen Mutu & Standar Green Building Indonesia',
    minChars: 15,
    maxChars: 80
  },
  {
    key: 'services.pillar4.desc',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Pilar #04 — Deskripsi',
    defaultValue:
      'Sertifikasi ISO 9001:2015 terkait kepuasan pelanggan sebagai bukti komitmen PT. Primalayan Citra Mandiri dalam menjaga kualitas instalasi green building & renewable energy untuk manufaktur.',
    multiline: true,
    minChars: 60,
    maxChars: 280
  },
  {
    key: 'services.pillar5.title',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Pilar #05 — Judul',
    defaultValue: 'PLTS LEGAL & LEGALITAS RESMI',
    minChars: 12,
    maxChars: 65
  },
  {
    key: 'services.pillar5.subtitle',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Pilar #05 — Subjudul',
    defaultValue: 'EPC PLTS Resmi Terdaftar di Lembaga Terkait',
    minChars: 15,
    maxChars: 80
  },
  {
    key: 'services.pillar5.desc',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Pilar #05 — Deskripsi',
    defaultValue:
      'Hanya perusahaan EPC PLTS resmi yang terdaftar yang boleh melakukan instalasi PLTS legal. Kami menjamin keamanan hukum, perizinan SLO/NIDI, dan keselamatan kelistrikan bangunan Anda.',
    multiline: true,
    minChars: 60,
    maxChars: 280
  },
  {
    key: 'services.cta.badge',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Kartu CTA — Badge Atas',
    defaultValue: 'SIAP MELAYANI DI SELURUH INDONESIA',
    minChars: 12,
    maxChars: 60
  },
  {
    key: 'services.cta.title',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Kartu CTA — Judul',
    defaultValue: 'Konsultasikan Kebutuhan Kapasitas PLTS Anda Bersama Tim Ahli Kami',
    minChars: 20,
    maxChars: 95
  },
  {
    key: 'services.cta.desc',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Kartu CTA — Deskripsi',
    defaultValue:
      'Dari rumah tinggal, ruko, klinik, kantor hingga pabrik industri — dapatkan desain sistem dan simulasi ROI gratis.',
    multiline: true,
    minChars: 40,
    maxChars: 180
  },
  {
    key: 'services.cta.btnPrimary',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Kartu CTA — Tombol Utama',
    defaultValue: 'Hubungi Cabang Terdekat',
    minChars: 10,
    maxChars: 45
  },
  {
    key: 'services.cta.btnSecondary',
    page: 'pelayanan-kami',
    section: '02. 5 Pilar Mengapa Memilih Kami & Kartu CTA',
    label: 'Kartu CTA — Tombol Kedua',
    defaultValue: 'Unduh Brosur & Proposal Standar',
    minChars: 10,
    maxChars: 50
  },
  {
    key: 'services.sim.kicker',
    page: 'pelayanan-kami',
    section: '03. Skema Layanan, Artikel & FAQ',
    label: 'Simulasi Skema — Label Kicker',
    defaultValue: '02. Simulasi Skema & Katalog Layanan PLTS',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'services.sim.title',
    page: 'pelayanan-kami',
    section: '03. Skema Layanan, Artikel & FAQ',
    label: 'Simulasi Skema — Judul Utama',
    defaultValue: 'Pilih Jenis Sistem PLTS untuk Melihat Animasi Alur Kerjanya',
    minChars: 20,
    maxChars: 95
  },
  {
    key: 'services.articles.kicker',
    page: 'pelayanan-kami',
    section: '03. Skema Layanan, Artikel & FAQ',
    label: 'Bagian Artikel — Label Kicker',
    defaultValue: '03. Wawasan & Edukasi Energi Surya',
    minChars: 15,
    maxChars: 65
  },
  {
    key: 'services.articles.title',
    page: 'pelayanan-kami',
    section: '03. Skema Layanan, Artikel & FAQ',
    label: 'Bagian Artikel — Judul',
    defaultValue: 'Artikel Teknis PLTS Prima Solar Energi',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'services.faq.kicker',
    page: 'pelayanan-kami',
    section: '03. Skema Layanan, Artikel & FAQ',
    label: 'Bagian FAQ — Label Kicker',
    defaultValue: '04. Tanya Jawab Umum (Schema.org FAQPage)',
    minChars: 15,
    maxChars: 70
  },
  {
    key: 'services.faq.title',
    page: 'pelayanan-kami',
    section: '03. Skema Layanan, Artikel & FAQ',
    label: 'Bagian FAQ — Judul',
    defaultValue: 'Pertanyaan Seputar Layanan & Garansi Kami',
    minChars: 15,
    maxChars: 75
  },

  // =========================================================================
  // 4. HALAMAN KEGIATAN
  // =========================================================================
  {
    key: 'activity.header.badge',
    page: 'kegiatan',
    section: '01. Header Halaman Kegiatan',
    label: 'Badge Atas Halaman Kegiatan',
    defaultValue: 'Kegiatan & Dokumentasi Lapangan · Survey, Instalasi & O&M PLTS',
    minChars: 20,
    maxChars: 95
  },
  {
    key: 'activity.header.title',
    page: 'kegiatan',
    section: '01. Header Halaman Kegiatan',
    label: 'Judul Utama (H1) Kegiatan',
    defaultValue: 'Dokumentasi Nyata Survey PLTS, Instalasi & Maintenance PLTS Nasional',
    minChars: 25,
    maxChars: 100
  },
  {
    key: 'activity.header.subtitle',
    page: 'kegiatan',
    section: '01. Header Halaman Kegiatan',
    label: 'Sub-Judul Header Kegiatan',
    defaultValue:
      'Lihat langsung aktivitas tim ahli PLTS & EPC PLTS resmi PT. Primalayan Citra Mandiri dalam melaksanakan perencanaan PLTS, desain PLTS, instalasi PLTS atap pabrik, PLTS Gudang, PLTS untuk villa, hingga layanan after sales PLTS.',
    multiline: true,
    minChars: 70,
    maxChars: 320
  },
  {
    key: 'activity.sop.kicker',
    page: 'kegiatan',
    section: '02. 5 Tahapan SOP EPC Instalasi PLTS',
    label: 'Label Kicker SOP EPC',
    defaultValue: '01. Alur Animasi Standar Pengerjaan Lapangan (SOP EPC)',
    minChars: 15,
    maxChars: 80
  },
  {
    key: 'activity.sop.title',
    page: 'kegiatan',
    section: '02. 5 Tahapan SOP EPC Instalasi PLTS',
    label: 'Judul Utama SOP EPC',
    defaultValue: '5 Tahap Instalasi PLTS Berstandar ISO 9001:2015',
    minChars: 20,
    maxChars: 85
  },
  {
    key: 'activity.sop.1Title',
    page: 'kegiatan',
    section: '02. 5 Tahapan SOP EPC Instalasi PLTS',
    label: 'Tahap #01 — Judul',
    defaultValue: 'Konsultasi & Survey PLTS Lokasi',
    minChars: 12,
    maxChars: 65
  },
  {
    key: 'activity.sop.1Desc',
    page: 'kegiatan',
    section: '02. 5 Tahapan SOP EPC Instalasi PLTS',
    label: 'Tahap #01 — Deskripsi',
    defaultValue:
      'Tim ahli PLTS melakukan survey PLTS atap maupun permukaan tanah (ground-mounted), inspeksi arah matahari, potensi shading, dan audit profil beban listrik harian.',
    multiline: true,
    minChars: 50,
    maxChars: 240
  },
  {
    key: 'activity.sop.2Title',
    page: 'kegiatan',
    section: '02. 5 Tahapan SOP EPC Instalasi PLTS',
    label: 'Tahap #02 — Judul',
    defaultValue: 'Perencanaan PLTS & Desain PLTS (ROI)',
    minChars: 12,
    maxChars: 65
  },
  {
    key: 'activity.sop.2Desc',
    page: 'kegiatan',
    section: '02. 5 Tahapan SOP EPC Instalasi PLTS',
    label: 'Tahap #02 — Deskripsi',
    defaultValue:
      'Perencanaan PLTS dan desain PLTS presisi menggunakan PVsyst: jumlah modul Grade A Tier-1, kapasitas inverter, dan simulasi cara menghitung ROI 25 tahun.',
    multiline: true,
    minChars: 50,
    maxChars: 240
  },
  {
    key: 'activity.sop.3Title',
    page: 'kegiatan',
    section: '02. 5 Tahapan SOP EPC Instalasi PLTS',
    label: 'Tahap #03 — Judul',
    defaultValue: 'Instalasi Atap Pabrik, Gudang, Villa & Rumah',
    minChars: 12,
    maxChars: 65
  },
  {
    key: 'activity.sop.3Desc',
    page: 'kegiatan',
    section: '02. 5 Tahapan SOP EPC Instalasi PLTS',
    label: 'Tahap #03 — Deskripsi',
    defaultValue:
      'Pemasangan rangka aluminium anodized bebas bocor oleh EPC PLTS resmi untuk PLTS atap pabrik, PLTS Gudang, PLTS untuk villa, gedung komersial, dan PLTS rumah.',
    multiline: true,
    minChars: 50,
    maxChars: 240
  },
  {
    key: 'activity.sop.4Title',
    page: 'kegiatan',
    section: '02. 5 Tahapan SOP EPC Instalasi PLTS',
    label: 'Tahap #04 — Judul',
    defaultValue: 'Kabel PLTS, Inverter & PLTS Legal',
    minChars: 12,
    maxChars: 65
  },
  {
    key: 'activity.sop.4Desc',
    page: 'kegiatan',
    section: '02. 5 Tahapan SOP EPC Instalasi PLTS',
    label: 'Tahap #04 — Deskripsi',
    defaultValue:
      'Penarikan kabel khusus DC PLTS, instalasi pengaman SPD/MCB/Fuse, komisioning Inverter Tier-1 bebas mati lampu (Hybrid), serta sertifikasi PLTS legal (SLO/NIDI).',
    multiline: true,
    minChars: 50,
    maxChars: 240
  },
  {
    key: 'activity.sop.5Title',
    page: 'kegiatan',
    section: '02. 5 Tahapan SOP EPC Instalasi PLTS',
    label: 'Tahap #05 — Judul',
    defaultValue: 'After Sales PLTS, Maintenance & O&M PLTS',
    minChars: 12,
    maxChars: 65
  },
  {
    key: 'activity.sop.5Desc',
    page: 'kegiatan',
    section: '02. 5 Tahapan SOP EPC Instalasi PLTS',
    label: 'Tahap #05 — Deskripsi',
    defaultValue:
      'Pengujian kamera termal, aktivasi monitoring smartphone, panduan cara membersihkan solar panel, serta jaminan maintenance PLTS & O&M PLTS di 263 service point.',
    multiline: true,
    minChars: 50,
    maxChars: 240
  },
  {
    key: 'activity.gallery.kicker',
    page: 'kegiatan',
    section: '03. Bagian Galeri Kegiatan Lapangan',
    label: 'Label Kicker Galeri Kegiatan',
    defaultValue: '02. Galeri Foto & Dokumentasi Kegiatan Lapangan',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'activity.gallery.title',
    page: 'kegiatan',
    section: '03. Bagian Galeri Kegiatan Lapangan',
    label: 'Judul Utama Galeri Kegiatan',
    defaultValue: 'Aktivitas Instalasi Panel Surya, Inverter & Proteksi Kelistrikan',
    minChars: 20,
    maxChars: 95
  },
  {
    key: 'activity.gallery.btnDetail',
    page: 'kegiatan',
    section: '03. Bagian Galeri Kegiatan Lapangan',
    label: 'Teks Tombol Detail Dokumentasi',
    defaultValue: 'Lihat Detail Dokumentasi',
    minChars: 10,
    maxChars: 45
  },

  // =========================================================================
  // 5. HALAMAN VIDEO
  // =========================================================================
  {
    key: 'video.header.badge',
    page: 'video',
    section: '01. Header & Bioskop Video Resmi',
    label: 'Badge Atas Halaman Video',
    defaultValue: 'Galeri Video Resmi · Save Our Earth, Save Our Life · Energi Terbarukan Indonesia',
    minChars: 20,
    maxChars: 105
  },
  {
    key: 'video.header.title',
    page: 'video',
    section: '01. Header & Bioskop Video Resmi',
    label: 'Judul Utama (H1) Video',
    defaultValue: 'Tayangan Edukasi Cara Kerja PLTS, Inverter & Solusi Green Building',
    minChars: 25,
    maxChars: 100
  },
  {
    key: 'video.header.subtitle',
    page: 'video',
    section: '01. Header & Bioskop Video Resmi',
    label: 'Sub-Judul Header Video',
    defaultValue:
      'Tonton dokumentasi resmi tim ahli PLTS PT. Primalayan Citra Mandiri: cara kerja inverter Tier-1, sistem Hybrid bebas mati lampu untuk rumah & PLTS untuk villa, serta instalasi PLTS atap pabrik dan PLTS Gudang.',
    multiline: true,
    minChars: 70,
    maxChars: 300
  },
  {
    key: 'video.theater.kicker',
    page: 'video',
    section: '01. Header & Bioskop Video Resmi',
    label: 'Bioskop Video — Label Kicker',
    defaultValue: '01. Bioskop Edukasi Surya & Video Resmi',
    minChars: 15,
    maxChars: 70
  },
  {
    key: 'video.theater.title',
    page: 'video',
    section: '01. Header & Bioskop Video Resmi',
    label: 'Bioskop Video — Judul',
    defaultValue: 'Video Unggulan Prima Solar Energi',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'video.eco.kicker',
    page: 'video',
    section: '02. Simulasi Interaktif Save Our Earth',
    label: 'Save Our Earth — Label Kicker',
    defaultValue: '02. Animasi Interaktif "Save Our Earth, Save Our Life"',
    minChars: 15,
    maxChars: 80
  },
  {
    key: 'video.eco.title',
    page: 'video',
    section: '02. Simulasi Interaktif Save Our Earth',
    label: 'Save Our Earth — Judul Utama',
    defaultValue: 'Simulasikan Kontribusi Panel Surya Anda bagi Kelestarian Bumi & Penghematan 25 Tahun',
    minChars: 25,
    maxChars: 110
  },
  {
    key: 'video.eco.subtitle',
    page: 'video',
    section: '02. Simulasi Interaktif Save Our Earth',
    label: 'Save Our Earth — Deskripsi',
    defaultValue:
      'Geser kapasitas PLTS di bawah ini untuk melihat animasi bagaimana sinar matahari menggantikan emisi batubara dan menumbuhkan ekuivalen ratusan pohon hijau setiap tahunnya.',
    multiline: true,
    minChars: 50,
    maxChars: 250
  },

  // =========================================================================
  // 6. HALAMAN BROSUR
  // =========================================================================
  {
    key: 'brochure.header.badge',
    page: 'brosur',
    section: '01. Header & Pusat Unduhan Brosur',
    label: 'Badge Atas Halaman Brosur',
    defaultValue: 'Brosur & Proposal Resmi · Perencanaan PLTS, Desain PLTS & ROI',
    minChars: 20,
    maxChars: 95
  },
  {
    key: 'brochure.header.title',
    page: 'brosur',
    section: '01. Header & Pusat Unduhan Brosur',
    label: 'Judul Utama (H1) Brosur',
    defaultValue: 'Katalog Brosur Produk, Spesifikasi Tier-1 & Proposal EPC PLTS Resmi',
    minChars: 25,
    maxChars: 100
  },
  {
    key: 'brochure.header.subtitle',
    page: 'brosur',
    section: '01. Header & Pusat Unduhan Brosur',
    label: 'Sub-Judul Header Brosur',
    defaultValue:
      'Pratinjau atau unduh Brosur-1, Brosur-2, Katalog PLTS legal, serta Proposal Perencanaan PLTS & Desain PLTS lengkap berisi estimasi harga panel surya rumah, biaya pemasangan PLTS industri, dan paket O&M PLTS.',
    multiline: true,
    minChars: 70,
    maxChars: 310
  },
  {
    key: 'brochure.dl.kicker',
    page: 'brosur',
    section: '01. Header & Pusat Unduhan Brosur',
    label: 'Pusat Unduhan — Label Kicker',
    defaultValue: '01. Pusat Unduhan Brosur & Proposal Resmi',
    minChars: 15,
    maxChars: 70
  },
  {
    key: 'brochure.dl.title',
    page: 'brosur',
    section: '01. Header & Pusat Unduhan Brosur',
    label: 'Pusat Unduhan — Judul Utama',
    defaultValue: 'Pilih Brosur atau Proposal untuk Pratinjau & Unduh Langsung',
    minChars: 20,
    maxChars: 95
  },
  {
    key: 'brochure.dl.subtitle',
    page: 'brosur',
    section: '01. Header & Pusat Unduhan Brosur',
    label: 'Pusat Unduhan — Deskripsi',
    defaultValue:
      'Sesuai dengan katalog resmi Prima Solar Energi, tersedia Brosur-1, Brosur-2, Unduh Brosur (PDF), dan Unduh Proposal (PDF).',
    multiline: true,
    minChars: 40,
    maxChars: 200
  },
  {
    key: 'brochure.dl.ctaProposal',
    page: 'brosur',
    section: '01. Header & Pusat Unduhan Brosur',
    label: 'Tombol Minta Proposal Khusus',
    defaultValue: 'Minta Proposal Khusus Gedung Anda',
    minChars: 12,
    maxChars: 55
  },

  // =========================================================================
  // 7. HALAMAN KONTAK KAMI
  // =========================================================================
  {
    key: 'contact.header.badge',
    page: 'kontak-kami',
    section: '01. Header & Info Kantor Pusat',
    label: 'Badge Atas Halaman Kontak Kami',
    defaultValue: 'Kontak Kami · Konsultasi PLTS, Survey PLTS & 14 Cabang Resmi',
    minChars: 20,
    maxChars: 95
  },
  {
    key: 'contact.header.title',
    page: 'kontak-kami',
    section: '01. Header & Info Kantor Pusat',
    label: 'Judul Utama (H1) Kontak Kami',
    defaultValue: 'Jadwalkan Konsultasi PLTS & Survey PLTS Bersama Ahli PLTS Kami',
    minChars: 25,
    maxChars: 100
  },
  {
    key: 'contact.header.subtitle',
    page: 'kontak-kami',
    section: '01. Header & Info Kantor Pusat',
    label: 'Sub-Judul Header Kontak Kami',
    defaultValue:
      'Kantor Pusat di Mangga Dua Raya, Jakarta Utara bersama 14 cabang resmi dan 263 authorized service point siap melayani konsultasi PLTS, survey PLTS, perencanaan PLTS, desain PLTS, instalasi PLTS legal, hingga after sales PLTS & maintenance PLTS.',
    multiline: true,
    minChars: 75,
    maxChars: 330
  },
  {
    key: 'contact.hq.kicker',
    page: 'kontak-kami',
    section: '01. Header & Info Kantor Pusat',
    label: 'Kantor Pusat — Label Kicker',
    defaultValue: '01. Kantor Pusat PT. Primalayan Citra Mandiri',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'contact.hq.title',
    page: 'kontak-kami',
    section: '01. Header & Info Kantor Pusat',
    label: 'Kantor Pusat — Judul',
    defaultValue: 'Head Office Prima Solar Energi',
    minChars: 12,
    maxChars: 65
  },
  {
    key: 'contact.hq.subtitle',
    page: 'kontak-kami',
    section: '01. Header & Info Kantor Pusat',
    label: 'Kantor Pusat — Deskripsi',
    defaultValue:
      'Silakan hubungi kantor pusat kami atau kunjungi langsung untuk konsultasi teknis PLTS On-Grid, Off-Grid, maupun Hybrid.',
    multiline: true,
    minChars: 40,
    maxChars: 200
  },
  {
    key: 'contact.hq.waButton',
    page: 'kontak-kami',
    section: '01. Header & Info Kantor Pusat',
    label: 'Teks Tombol Chat WhatsApp Pusat',
    defaultValue: 'Chat WhatsApp Kantor Pusat (+62 896-8426-8209)',
    minChars: 15,
    maxChars: 65
  },
  {
    key: 'contact.form.kicker',
    page: 'kontak-kami',
    section: '02. Formulir Konsultasi & Survei Gratis',
    label: 'Formulir — Label Kicker',
    defaultValue: '02. Formulir Konsultasi & Jadwal Survei Lokasi Gratis',
    minChars: 15,
    maxChars: 80
  },
  {
    key: 'contact.form.title',
    page: 'kontak-kami',
    section: '02. Formulir Konsultasi & Survei Gratis',
    label: 'Formulir — Judul Utama',
    defaultValue: 'Kirim Permintaan Penawaran PLTS ke Cabang Terdekat',
    minChars: 20,
    maxChars: 85
  },
  {
    key: 'contact.form.subtitle',
    page: 'kontak-kami',
    section: '02. Formulir Konsultasi & Survei Gratis',
    label: 'Formulir — Deskripsi',
    defaultValue:
      'Data formulir Anda langsung dikirimkan ke email resmi primasolarenergy@datascrip.co.id serta tercatat di sistem Admin CMS untuk ditindaklanjuti tim engineer cabang Anda.',
    multiline: true,
    minChars: 40,
    maxChars: 240
  },
  {
    key: 'contact.form.submitLabel',
    page: 'kontak-kami',
    section: '02. Formulir Konsultasi & Survei Gratis',
    label: 'Formulir — Teks Tombol Kirim',
    defaultValue: 'Kirim Permintaan ke primasolarenergy@datascrip.co.id',
    minChars: 15,
    maxChars: 75
  },
  {
    key: 'contact.form.successMessage',
    page: 'kontak-kami',
    section: '02. Formulir Konsultasi & Survei Gratis',
    label: 'Formulir — Pesan Sukses Terkirim',
    defaultValue:
      'Terima kasih! Permintaan konsultasi & survei Anda telah langsung dikirim ke primasolarenergy@datascrip.co.id dan tercatat di database Admin CMS Prima Solar Energi.',
    multiline: true,
    minChars: 40,
    maxChars: 250
  },
  {
    key: 'contact.branches.kicker',
    page: 'kontak-kami',
    section: '03. Direktori 14 Lokasi Cabang Resmi',
    label: 'Direktori Cabang — Label Kicker',
    defaultValue: '03. Tabel Resmi Lokasi Cabang & Nomor WhatsApp Prima Solar Energi',
    minChars: 20,
    maxChars: 85
  },
  {
    key: 'contact.branches.title',
    page: 'kontak-kami',
    section: '03. Direktori 14 Lokasi Cabang Resmi',
    label: 'Direktori Cabang — Judul Utama',
    defaultValue: 'Kantor Pusat & 14 Lokasi Cabang Resmi di Seluruh Indonesia',
    minChars: 20,
    maxChars: 95
  },
  {
    key: 'contact.branches.subtitle',
    page: 'kontak-kami',
    section: '03. Direktori 14 Lokasi Cabang Resmi',
    label: 'Direktori Cabang — Deskripsi',
    defaultValue:
      'Klik langsung nomor WhatsApp cabang di kota Anda untuk konsultasi cepat atau pilih kota untuk melihat halaman Local GEO SEO.',
    multiline: true,
    minChars: 40,
    maxChars: 200
  }
];
