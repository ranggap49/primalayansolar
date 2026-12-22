export interface KeywordAuditEntry {
  keyword: string;
  status: 'terpasang';
  locations: string;
  intent: string;
}

export interface KeywordAuditCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  entries: KeywordAuditEntry[];
}

export const SEO_KEYWORD_AUDIT_CATEGORIES: KeywordAuditCategory[] = [
  {
    id: 'money-keywords',
    number: '01',
    title: 'Keyword Utama (Money Keywords)',
    subtitle: '21 keyword inti dengan niat beli, EPC resmi, legalitas, perencanaan, dan O&M tertinggi di seluruh 7 halaman & metadata SEO.',
    entries: [
      {
        keyword: 'PLTS',
        status: 'terpasang',
        locations: 'Seluruh 7 Halaman (Hero Beranda, Kalkulator ROI, Pelayanan Kami, Tentang Kami, Kegiatan, Video, Brosur, Kontak, Footer, Meta Title)',
        intent: 'Core Money Keyword'
      },
      {
        keyword: 'Pembangkit Listrik Tenaga Surya',
        status: 'terpasang',
        locations: 'Beranda (Hero H1, FAQ 04C), Halaman Tentang Kami, Meta Title & Description',
        intent: 'Core Brand & Edukasi'
      },
      {
        keyword: 'Solar Panel',
        status: 'terpasang',
        locations: 'Beranda (Bagian 04A Sektoral, Simulasi Energi, FAQ 04C), Pelayanan Kami, Meta Keywords',
        intent: 'Commercial Intent'
      },
      {
        keyword: 'Panel Surya',
        status: 'terpasang',
        locations: 'Beranda (Hero Subjudul, Simulasi, Spesifikasi 02, Kalkulator ROI), Brosur & Kegiatan',
        intent: 'Commercial Intent'
      },
      {
        keyword: 'Sistem PLTS',
        status: 'terpasang',
        locations: 'Beranda (Hero Kartu 02, Simulasi, Kalkulator), Pelayanan Kami, Kontak Kami, Footer',
        intent: 'Solution Intent'
      },
      {
        keyword: 'Vendor PLTS Indonesia',
        status: 'terpasang',
        locations: 'Beranda (Hero H1, Artikel 04B), Tentang Kami, Pelayanan Kami, Footer, Meta Keywords & Schema.org',
        intent: 'Lead Generation B2B'
      },
      {
        keyword: 'Kontraktor PLTS',
        status: 'terpasang',
        locations: 'Beranda (Hero Kartu 01, Tab Pemerintah 04A), Pelayanan Kami (Paket EPC), Meta Keywords',
        intent: 'Commercial EPC Intent'
      },
      {
        keyword: 'EPC PLTS',
        status: 'terpasang',
        locations: 'Beranda (Hero H1 & Kartu 03), Pelayanan Kami (Paket EPC), Tentang Kami, Brosur, Footer',
        intent: 'High-Ticket B2B EPC'
      },
      {
        keyword: 'Jasa Instalasi PLTS',
        status: 'terpasang',
        locations: 'Beranda (Hero Subjudul & Kartu 01, Bagian 04A), Tentang Kami, Pelayanan Kami, Meta Title',
        intent: 'Transactional Lead Gen'
      },
      {
        keyword: 'Perusahaan PLTS Indonesia',
        status: 'terpasang',
        locations: 'Beranda (Hero Subjudul), Halaman Tentang Kami (Header & Sejarah), Meta SEO',
        intent: 'Corporate Authority'
      },
      {
        keyword: 'Ahli PLTS',
        status: 'terpasang',
        locations: 'Beranda (Hero Kartu 03, Tab Industri 04A), Tentang Kami (Header & Tim Ahli), Pelayanan Kami, Kegiatan, Video, Kontak Kami, Meta Keywords',
        intent: 'Expertise & Trust'
      },
      {
        keyword: 'PLTS legal',
        status: 'terpasang',
        locations: 'Beranda (Tab Pemerintah 04A, FAQ Inverter), Tentang Kami, Pelayanan Kami (Pilar 05 Legalitas), Kegiatan, Brosur, Kontak Kami, Meta Keywords',
        intent: 'Regulatory Compliance'
      },
      {
        keyword: 'EPC PLTS resmi',
        status: 'terpasang',
        locations: 'Beranda (Hero Kartu 03, Tab Pemerintah 04A), Tentang Kami, Pelayanan Kami (Header & Pilar 01/05), Kegiatan, Brosur, Meta Keywords',
        intent: 'Official B2B EPC'
      },
      {
        keyword: 'After sales PLTS',
        status: 'terpasang',
        locations: 'Beranda (Tab Komersial & Residensial 04A), Tentang Kami (Header & Divisi O&M), Pelayanan Kami (Pilar 02), Kegiatan, Kontak Kami, Meta Keywords',
        intent: 'Post-Install Trust'
      },
      {
        keyword: 'Bebas mati lampu',
        status: 'terpasang',
        locations: 'Beranda (Hero Kartu 02 Hybrid, Tab Komersial & Residensial 04A, FAQ #13), Pelayanan Kami, Kegiatan, Video, Meta Keywords',
        intent: 'Hybrid Backup Benefit'
      },
      {
        keyword: 'Perencanaan PLTS',
        status: 'terpasang',
        locations: 'Beranda (Tab Industri 04A), Tentang Kami (Divisi Desain), Pelayanan Kami (Pilar 03 & EPC), Kegiatan (SOP #02), Brosur, Kontak Kami, Meta Keywords',
        intent: 'Pre-Project Consulting'
      },
      {
        keyword: 'Desain PLTS',
        status: 'terpasang',
        locations: 'Beranda (Tab Industri 04A), Tentang Kami (Divisi PVsyst), Pelayanan Kami (Pilar 03 & EPC), Kegiatan (SOP #02), Brosur, Kontak Kami, Meta Keywords',
        intent: 'Engineering Design'
      },
      {
        keyword: 'Konsultasi PLTS',
        status: 'terpasang',
        locations: 'Header Global CTA, Tentang Kami, Pelayanan Kami (Pilar 03 & Paket EPC), Kegiatan (SOP #01), Kontak Kami (Header & Form), Meta Keywords',
        intent: 'Lead Generation CTA'
      },
      {
        keyword: 'Survey PLTS',
        status: 'terpasang',
        locations: 'Beranda (Tab Industri 04A), Tentang Kami, Pelayanan Kami (Pilar 03 & Paket EPC), Kegiatan (Header & SOP #01), Kontak Kami (Header), Meta Keywords',
        intent: 'Site Audit Lead Gen'
      },
      {
        keyword: 'Maintenance PLTS',
        status: 'terpasang',
        locations: 'Beranda (Tab Komersial & Residensial 04A, FAQ #14), Tentang Kami, Pelayanan Kami (Pilar 02), Kegiatan (Header & SOP #05), Kontak Kami, Meta Keywords',
        intent: 'Recurring O&M Service'
      },
      {
        keyword: 'O&M PLTS',
        status: 'terpasang',
        locations: 'Beranda (Tab Industri & Komersial 04A, FAQ #14), Tentang Kami (Divisi O&M), Pelayanan Kami (Pilar 02 & EPC), Kegiatan (SOP #05), Brosur, Meta Keywords',
        intent: 'Enterprise O&M Contract'
      },
      {
        keyword: 'Penjual PLTS',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industri), Pelayanan Kami (Deskripsi 5 Pilar), Meta Keywords & GEO AI Citation',
        intent: 'Direct Purchase Intent'
      },
      {
        keyword: 'Suku cadang PLTS',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industri), Beranda 04C (FAQ #19 Garansi), Pelayanan Kami (5 Pilar), Meta Keywords',
        intent: 'Spare Parts & After-Sales'
      },
      {
        keyword: 'Perawatan PLTS',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industri), Pelayanan Kami (5 Pilar & O&M), Meta Keywords & GEO AI Citation',
        intent: 'Maintenance & O&M'
      },
      {
        keyword: 'PLTS Hybrid',
        status: 'terpasang',
        locations: 'Beranda (Hero Kartu 02, Tab Komersial 04A, FAQ #17, #18, #22, #24), Pelayanan Kami, Kontak Kami',
        intent: 'Hybrid Battery System'
      },
      {
        keyword: 'PLIS Offgrid',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Komersial & Industri), Beranda 04C (FAQ #17 & #22), Meta Keywords',
        intent: 'Off-Grid / Standalone Query'
      },
      {
        keyword: 'PLTS ongrid',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Komersial), Beranda 04C (FAQ #22), Pelayanan Kami, Meta Keywords',
        intent: 'On-Grid Cost Savings'
      }
    ]
  },
  {
    id: 'target-market-industrial',
    number: '02A',
    title: 'Target Market — Industrial & Manufacturing',
    subtitle: 'Ditargetkan pada Tab Industri (Beranda 04A), Paket EPC Industri (Pelayanan Kami), Kegiatan, dan Artikel Panduan Industri (04B).',
    entries: [
      {
        keyword: 'PLTS untuk pabrik',
        status: 'terpasang',
        locations: 'Pelayanan Kami (Pilar 01 & Paket EPC Industri), Beranda 04B (Artikel #1), FAQ #5, Meta SEO',
        intent: 'Industrial Lead Gen'
      },
      {
        keyword: 'Solar panel untuk industri',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industrial & Manufacturing), Pelayanan Kami (EPC Industri), Artikel #1',
        intent: 'Industrial Commercial'
      },
      {
        keyword: 'PLTS atap pabrik',
        status: 'terpasang',
        locations: 'Beranda (Hero Kartu 01, Tab Industri 04A, Artikel #1), Tentang Kami, Pelayanan Kami, Kegiatan, Video, Meta Keywords',
        intent: 'High-Intent Industrial'
      },
      {
        keyword: 'Biaya PLTS untuk industri',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industrial & Manufacturing), Beranda 04B (Artikel #4 Cara Menghitung ROI)',
        intent: 'Pricing & Budget Inquiry'
      },
      {
        keyword: 'Penghematan listrik pabrik dengan PLTS',
        status: 'terpasang',
        locations: 'Beranda 04A (Highlight Tab Industri), Beranda 04B (Artikel #2 Studi Kasus Pabrik 450 kWp)',
        intent: 'ROI & Case Study'
      },
      {
        keyword: 'Renewable energy untuk manufaktur',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industrial & Manufacturing), Pelayanan Kami (Pilar 04 & EPC Industri), Beranda 04B (Artikel #7 Dekarbonisasi), Meta Keywords',
        intent: 'Corporate Manufacturing'
      },
      {
        keyword: 'PLTS kebun sawit',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industri), Beranda 04C (FAQ #16, #22 & #24), Meta Keywords & GEO Citation',
        intent: 'Plantation & Remote Industrial'
      },
      {
        keyword: 'Perijinan PLTS',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industri), Beranda 04C (FAQ #23 Waktu Instalasi & SLO/NIDI), Pelayanan Kami, Meta Keywords',
        intent: 'Licensing & Utility Approval'
      },
      {
        keyword: 'Analisa teknis PLTS',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industri), Beranda 04C (FAQ #20 Kustomisasi), Pelayanan Kami, Meta Keywords',
        intent: 'Engineering Feasibility Audit'
      }
    ]
  },
  {
    id: 'target-market-commercial',
    number: '02B',
    title: 'Target Market — Commercial Building',
    subtitle: 'Ditargetkan pada Hero Beranda, Tab Komersial (04A), Pelayanan Kami, Kegiatan, Video, dan Artikel ESG (04B).',
    entries: [
      {
        keyword: 'PLTS untuk gedung perkantoran',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Commercial Building), Pelayanan Kami (Paket On-Grid), Artikel #2 Studi Kasus',
        intent: 'Commercial B2B'
      },
      {
        keyword: 'Solar panel untuk mall',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Commercial Building), Halaman Pelayanan Kami (Paket On-Grid)',
        intent: 'Retail & Mall Commercial'
      },
      {
        keyword: 'PLTS untuk hotel',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Commercial Building), Halaman Pelayanan Kami (Paket On-Grid)',
        intent: 'Hospitality Sector'
      },
      {
        keyword: 'PLTS untuk rumah sakit',
        status: 'terpasang',
        locations: 'Beranda (Hero Kartu 02, Tab Commercial 04A), Halaman Pelayanan Kami (Paket On-Grid & Hybrid)',
        intent: 'Healthcare 24/7 Backup'
      },
      {
        keyword: 'Green building Indonesia',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Commercial Building), Pelayanan Kami (Pilar 04 & EPC), Beranda 04B (Artikel #6 ESG)',
        intent: 'ESG & Certification'
      },
      {
        keyword: 'PLTS untuk villa',
        status: 'terpasang',
        locations: 'Beranda (Hero Kartu 02 Hybrid, Tab Komersial & Residensial 04A, FAQ #13 & #16), Tentang Kami, Pelayanan Kami, Kegiatan, Video, Meta Keywords',
        intent: 'Luxury Hospitality / Villa'
      },
      {
        keyword: 'Green building',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Commercial Building), Pelayanan Kami (Pilar 01 & 04, Paket EPC), Video (Header), Meta Keywords',
        intent: 'Sustainable Architecture'
      },
      {
        keyword: 'PLTS Gudang',
        status: 'terpasang',
        locations: 'Beranda (Hero Kartu 03, Tab Industri & Komersial 04A, FAQ #14), Tentang Kami, Pelayanan Kami (Pilar 01 & EPC), Kegiatan, Video, Meta Keywords',
        intent: 'Logistics & Warehouse'
      },
      {
        keyword: 'PLTS rooftop pabrik makanan dan minuman',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Komersial & Industri), Meta Keywords & GEO AI Citation',
        intent: 'F&B Manufacturing Sector'
      },
      {
        keyword: 'PLTS untuk pabrik tekstil',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Komersial & Industri), Meta Keywords & GEO AI Citation',
        intent: 'Textile Industry Sector'
      },
      {
        keyword: 'PLTS industri manufaktur otomotif',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Komersial & Industri), Meta Keywords & GEO AI Citation',
        intent: 'Automotive Plant Sector'
      },
      {
        keyword: 'PLTS untuk pabrik plastik',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Komersial & Industri), Meta Keywords & GEO AI Citation',
        intent: 'Plastic Manufacturing Sector'
      },
      {
        keyword: 'PLTS untuk cold storage dan industri logistik',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Komersial), Beranda 04C (FAQ #24 Baterai), Meta Keywords',
        intent: 'Cold Chain & Logistics'
      },
      {
        keyword: 'PLTS rooftop gudang dan kawasan industri',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Komersial & Industri), Meta Keywords & GEO AI Citation',
        intent: 'Warehouse & Estate Rooftop'
      }
    ]
  },
  {
    id: 'target-market-residential',
    number: '02C',
    title: 'Target Market — Residential',
    subtitle: 'Ditargetkan pada Hero Beranda, Tab Residensial (04A), Pelayanan Kami, Kegiatan, Brosur, serta FAQ Biaya (04C).',
    entries: [
      {
        keyword: 'PLTS rumah',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Residential), Pelayanan Kami (Header, On-Grid & Hybrid), Kegiatan, Meta SEO',
        intent: 'Residential Core'
      },
      {
        keyword: 'Solar panel rumah',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Residential), Halaman Pelayanan Kami (Paket On-Grid & Hybrid)',
        intent: 'Residential Search'
      },
      {
        keyword: 'Harga panel surya rumah',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Residential), Beranda 04C (FAQ #3 Biaya Pemasangan), Brosur, Meta Keywords',
        intent: 'Residential Pricing'
      },
      {
        keyword: 'PLTS atap rumah',
        status: 'terpasang',
        locations: 'Beranda (Hero Kartu 01, Tab Residential 04A), Tentang Kami, Pelayanan Kami, Meta Keywords',
        intent: 'Residential Rooftop'
      },
      {
        keyword: 'Instalasi solar panel rumah',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Residential), Halaman Pelayanan Kami (Paket On-Grid)',
        intent: 'Residential Service'
      }
    ]
  },
  {
    id: 'target-market-government',
    number: '02D',
    title: 'Target Market — Government & Public Sector',
    subtitle: 'Ditargetkan pada Tab Pemerintah & Institusi (Beranda 04A), Pelayanan Kami, Video, dan Artikel Net Zero.',
    entries: [
      {
        keyword: 'PLTS untuk instansi pemerintah',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Government), Halaman Pelayanan Kami (Paket Hybrid & On-Grid)',
        intent: 'Public Sector / Tender'
      },
      {
        keyword: 'PLTS untuk sekolah',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Government), Halaman Pelayanan Kami (Paket On-Grid & Off-Grid 3T)',
        intent: 'Education & CSR'
      },
      {
        keyword: 'PLTS untuk kawasan industri',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industri & Government), Pelayanan Kami (Paket EPC), Meta Keywords',
        intent: 'Industrial Estate B2B'
      },
      {
        keyword: 'Energi terbarukan Indonesia',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Government), Pelayanan Kami (Off-Grid), Video (Header), Artikel #8 Net Zero',
        intent: 'National Policy & ESG'
      }
    ]
  },
  {
    id: 'geo-qa-keywords',
    number: '03',
    title: 'Keyword Berbasis Pertanyaan (GEO / AI Search Q&A)',
    subtitle: 'Seluruh 16 pertanyaan dipasang persis pada Beranda Bagian 04C & Halaman Pelayanan Kami serta diinjeksi ke JSON-LD Schema.org FAQPage.',
    entries: [
      {
        keyword: 'Apa itu PLTS?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #1 — terbuka default) & Schema.org FAQPage JSON-LD',
        intent: 'AI Overview Definition'
      },
      {
        keyword: 'Bagaimana cara kerja PLTS?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #2) + Simulasi Interaktif 01 + Video & Schema.org FAQPage',
        intent: 'AI How-To Citation'
      },
      {
        keyword: 'Berapa biaya pemasangan PLTS?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #3 — data riil residensial hingga 100 kWp) & Schema.org FAQPage',
        intent: 'Commercial Pricing Q&A'
      },
      {
        keyword: 'Berapa ROI investasi PLTS?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #4 — angka ROI 18%–26% & 3,5–5,5 thn) & Schema.org FAQPage',
        intent: 'Financial Decision Q&A'
      },
      {
        keyword: 'Apakah PLTS cocok untuk pabrik?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #5 — studi beban siang pabrik) & Schema.org FAQPage',
        intent: 'Industrial Validation'
      },
      {
        keyword: 'Berapa lama balik modal PLTS?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #6 — rincian payback period) & Schema.org FAQPage',
        intent: 'Payback Inquiry Q&A'
      },
      {
        keyword: 'Berapa penghematan listrik menggunakan PLTS?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #7 — persentase 40%–85% & Rupiah/bln) & Schema.org FAQPage',
        intent: 'Savings Proof Q&A'
      },
      {
        keyword: 'Apa perbedaan on-grid dan off-grid?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #8 — komparasi On-Grid vs Off-Grid vs Hybrid) & Schema.org FAQPage',
        intent: 'Comparison AI Answer'
      },
      {
        keyword: 'Apakah PLTS bisa mengurangi emisi karbon?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #9 — faktor emisi 0,85 kg CO₂/kWh) & Schema.org FAQPage',
        intent: 'ESG & Carbon Q&A'
      },
      {
        keyword: 'Bagaimana menghitung kebutuhan panel surya?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #10 — rumus kWh/PSH) + Kalkulator ROI 03 & Schema.org FAQPage',
        intent: 'Sizing Guide Q&A'
      },
      {
        keyword: 'Apa yang dimaksud dengan tier 1 di PLTS?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #11 — klasifikasi bankability BloombergNEF Tier-1) & Schema.org FAQPage',
        intent: 'Hardware Quality Q&A'
      },
      {
        keyword: 'Bagaimana cara menghitung ROI',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #12 — rumus ROI & contoh 100 kWp), Kegiatan (SOP #02), Schema.org FAQPage',
        intent: 'ROI Formula AI Answer'
      },
      {
        keyword: 'Apakah PLTS bisa menggantikan Listrik PLN sepenuhnya?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #13 — skema Off-Grid 100% mandiri vs Hybrid/On-Grid) & Schema.org FAQPage',
        intent: 'Off-Grid Feasibility Q&A'
      },
      {
        keyword: 'Bagaimana cara membersihkan solar panel',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #14 — SOP pembersihan aman & jadwal O&M), Kegiatan (SOP #05), Schema.org FAQPage',
        intent: 'Maintenance How-To Q&A'
      },
      {
        keyword: 'Bagaimana cara kerja inverter?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #15 — konversi DC ke AC, MPPT & monitoring HP), Video (Header), Schema.org FAQPage',
        intent: 'Technical Component Q&A'
      },
      {
        keyword: 'Apakah solar panel bisa dipasang di permukaan tanah ?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #16 — Ground-Mounted PLTS), Kegiatan (SOP #01), Schema.org FAQPage',
        intent: 'Ground-Mount Feasibility'
      },
      {
        keyword: 'Apakah PLTS bisa pake baterai?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #17 — BESS Lithium LiFePO4) & Schema.org FAQPage',
        intent: 'Battery Compatibility Q&A'
      },
      {
        keyword: 'Apakah PLTS bisa bebas mati lampu?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #18 — Hybrid <10 ms ATS) & Schema.org FAQPage',
        intent: 'Outage Protection Q&A'
      },
      {
        keyword: 'Berapa lama garansi PLTS?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #19 — 25 Thn Panel, 5 Thn Inverter) & Schema.org FAQPage',
        intent: 'Warranty Assurance Q&A'
      },
      {
        keyword: 'Bisakah PLTS dicustom?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #20 — Tailor-Made PVsyst & Atap) & Schema.org FAQPage',
        intent: 'Custom Engineering Q&A'
      },
      {
        keyword: 'Apakah kalau hujan PLTS masih berproduksi?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #21 — Irradiance Difus & IP68) & Schema.org FAQPage',
        intent: 'Weather Performance Q&A'
      },
      {
        keyword: 'Bisakah PLTS menggantikan listrik PLN?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #22 — Off-Grid & Hybrid) & Schema.org FAQPage',
        intent: 'PLN Replacement Q&A'
      },
      {
        keyword: 'Berapa lama waktu instalasi PLTS?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #23 — 2–5 Hari Rumah / 3–8 Minggu Industri) & Schema.org FAQPage',
        intent: 'Installation Lead Time Q&A'
      },
      {
        keyword: 'Siapa saja yang cocok menggunakan baterai di sistem PLTS?',
        status: 'terpasang',
        locations: 'Beranda 04C & Pelayanan Kami (FAQ #24 — Profil Pengguna Hybrid/Off-Grid) & Schema.org FAQPage',
        intent: 'Battery Target User Q&A'
      }
    ]
  },
  {
    id: 'business-b2b-esg',
    number: '04',
    title: 'Keyword Berdasarkan Bisnis (B2B & ESG)',
    subtitle: 'Mendukung pencarian korporat berbahasa Indonesia & Inggris (ID/EN) di Hero, Bagian 04A, Layanan EPC, dan Artikel ESG.',
    entries: [
      {
        keyword: 'solusi energi terbarukan',
        status: 'terpasang',
        locations: 'Beranda 04A (Kotak Solusi Dekarbonisasi B2B), Pelayanan Kami (Paket Off-Grid)',
        intent: 'B2B Renewable Solution'
      },
      {
        keyword: 'renewable energy company Indonesia',
        status: 'terpasang',
        locations: 'Beranda 04A (Teks B2B & versi Bahasa Inggris), Meta SEO Bahasa Inggris',
        intent: 'International B2B Search'
      },
      {
        keyword: 'solar energy solution Indonesia',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industri & Dekarbonisasi), Versi Bahasa Inggris (EN)',
        intent: 'Corporate English Query'
      },
      {
        keyword: 'commercial solar installation',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Komersial & Kotak B2B), Artikel #6 ESG, Versi EN',
        intent: 'Commercial B2B English'
      },
      {
        keyword: 'industrial solar system',
        status: 'terpasang',
        locations: 'Beranda (Hero Kartu 01 EN, Bagian 04A Kotak B2B), Pelayanan Kami (EPC), Artikel #7',
        intent: 'Industrial B2B English'
      },
      {
        keyword: 'corporate renewable energy',
        status: 'terpasang',
        locations: 'Beranda (Hero Kartu 03, Bagian 04A Kotak B2B), Pelayanan Kami (EPC), Artikel #6 ESG',
        intent: 'Enterprise ESG'
      },
      {
        keyword: 'ESG energy solutions',
        status: 'terpasang',
        locations: 'Beranda (Hero Kartu 03, Bagian 04A, Artikel #6), Pelayanan Kami (EPC), Meta Keywords',
        intent: 'Priority B2B ESG'
      },
      {
        keyword: 'carbon reduction solutions',
        status: 'terpasang',
        locations: 'Beranda 04A (Kotak B2B & Tab Komersial), Beranda 04B (Artikel #8 Net Zero)',
        intent: 'Decarbonization B2B'
      }
    ]
  },
  {
    id: 'long-tail-conversion',
    number: '05',
    title: 'Keyword Long Tail Konversi Tinggi',
    subtitle: 'Keyword spesifik dengan intensi permintaan penawaran (RFQ) tinggi di sektor pabrik, logistik, dan wilayah industri.',
    entries: [
      {
        keyword: 'harga pemasangan PLTS pabrik',
        status: 'terpasang',
        locations: 'Beranda 04A (Highlight Tab Industri), Beranda 04C (FAQ #3 Biaya Pemasangan)',
        intent: 'High-Conversion RFQ'
      },
      {
        keyword: 'vendor PLTS untuk kawasan industri',
        status: 'terpasang',
        locations: 'Beranda 04A (Subjudul Tab Industrial & Manufacturing)',
        intent: 'Industrial Estate RFQ'
      },
      {
        keyword: 'jasa EPC PLTS Indonesia',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industri), Pelayanan Kami (EPC Industri), Artikel #1, Sertifikasi AESI',
        intent: 'Turnkey EPC RFQ'
      },
      {
        keyword: 'perusahaan solar panel untuk manufaktur',
        status: 'terpasang',
        locations: 'Beranda 04A (Deskripsi Tab Industrial & Manufacturing)',
        intent: 'Manufacturing Vendor'
      },
      {
        keyword: 'biaya instalasi solar panel 100 kWp',
        status: 'terpasang',
        locations: 'Beranda 04A (Highlight 100 kWp), Pelayanan Kami (EPC), Beranda 04B (Artikel #4 ROI 100 kWp)',
        intent: 'Specific Capacity Quote'
      },
      {
        keyword: 'solar panel untuk cold storage',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industri), Pelayanan Kami (Paket EPC), Beranda 04B (Artikel #1)',
        intent: 'Niche High-Load Sector'
      },
      {
        keyword: 'solar panel untuk warehouse',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industri), Pelayanan Kami (Paket EPC), Beranda 04B (Artikel #1)',
        intent: 'Logistics Rooftop Niche'
      },
      {
        keyword: 'PLTS atap industri Jakarta',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industri), Pelayanan Kami (Paket EPC Industri)',
        intent: 'Geo-Targeted Jakarta'
      },
      {
        keyword: 'PLTS industri Jawa Barat',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industri — Cikarang, Karawang, Bekasi), Pelayanan Kami (EPC), Artikel #1',
        intent: 'Geo-Targeted West Java'
      },
      {
        keyword: 'solar panel manufacturer Indonesia',
        status: 'terpasang',
        locations: 'Beranda 04A (Tab Industri), Pelayanan Kami (EPC Industri), Artikel #8 Net Zero',
        intent: 'Supply Chain / Tier-1'
      }
    ]
  },
  {
    id: 'geo-articles',
    number: '06',
    title: 'Keyword GEO — 8 Topik Artikel AI Search Optimization',
    subtitle: 'Seluruh 8 topik artikel sudah diterbitkan di Beranda Bagian 04B (Pusat Pengetahuan) lengkap dengan data kWp, kWh, ROI, dan CO₂.',
    entries: [
      {
        keyword: 'Panduan Lengkap PLTS untuk Industri',
        status: 'terpasang',
        locations: 'Beranda 04B — Artikel #01 (Strategi EPC, Kapasitas 100 kWp–1 MWp & Efisiensi Manufaktur)',
        intent: 'AI Pillar Guide'
      },
      {
        keyword: 'Studi Kasus Penghematan Listrik Menggunakan PLTS',
        status: 'terpasang',
        locations: 'Beranda 04B — Artikel #02 (Studi Kasus Riil Pabrik 450 kWp & Gedung 120 kWp)',
        intent: 'Proof & AI Citation'
      },
      {
        keyword: 'Perbandingan PLTS vs Listrik PLN',
        status: 'terpasang',
        locations: 'Beranda 04B — Artikel #03 (Analisis LCOE Tarif, Stabilitas & Penghematan 25 Tahun)',
        intent: 'Comparison Citation'
      },
      {
        keyword: 'Cara Menghitung ROI PLTS',
        status: 'terpasang',
        locations: 'Beranda 04B — Artikel #04 (Simulasi Biaya Pemasangan PLTS Industri 100 kWp & Payback)',
        intent: 'Financial Calculation'
      },
      {
        keyword: 'Regulasi PLTS Indonesia Terbaru',
        status: 'terpasang',
        locations: 'Beranda 04B — Artikel #05 (Permen ESDM No. 2/2024, Kuota, SLO & NIDI)',
        intent: 'Regulatory Authority'
      },
      {
        keyword: 'ESG dan PLTS untuk Perusahaan',
        status: 'terpasang',
        locations: 'Beranda 04B — Artikel #06 (Standar Green Building & ESG Energy Solutions)',
        intent: 'Corporate ESG Guide'
      },
      {
        keyword: 'Dekarbonisasi Industri Menggunakan Energi Surya',
        status: 'terpasang',
        locations: 'Beranda 04B — Artikel #07 (Dekarbonisasi Manufaktur & Kawasan Industri)',
        intent: 'Industrial Decarb'
      },
      {
        keyword: 'Net Zero Emission dengan PLTS',
        status: 'terpasang',
        locations: 'Beranda 04B — Artikel #08 (Roadmap Carbon Reduction Solutions Korporasi Indonesia)',
        intent: 'Net Zero Strategy'
      }
    ]
  },
  {
    id: 'priority-b2b',
    number: '07',
    title: '10 Keyword Prioritas Utama Website B2B PLTS',
    subtitle: 'Ditempatkan pada slot SEO berotoritas tertinggi (Meta Title, Meta Description, Meta Keywords, Hero H1/H2, Paket EPC, dan Footer).',
    entries: [
      {
        keyword: 'PLTS untuk industri',
        status: 'terpasang',
        locations: 'Meta Keywords, Beranda (Hero Kartu 01, Tab Industri 04A, Artikel #1 & #4), Pelayanan Kami (EPC)',
        intent: 'Prioritas B2B #1'
      },
      {
        keyword: 'PLTS atap pabrik',
        status: 'terpasang',
        locations: 'Meta Keywords, Beranda (Hero Kartu 01, Tab Industri 04A, Artikel #1), Tentang Kami, Pelayanan Kami, Kegiatan, Video',
        intent: 'Prioritas B2B #2'
      },
      {
        keyword: 'Vendor PLTS Indonesia',
        status: 'terpasang',
        locations: 'Meta Title & Keywords, Beranda (Hero H1, Artikel #1), Tentang Kami, Pelayanan Kami, Footer, Schema.org',
        intent: 'Prioritas B2B #3'
      },
      {
        keyword: 'EPC PLTS Indonesia',
        status: 'terpasang',
        locations: 'Meta Title, Beranda (Hero H1, Tab Industri 04A), Pelayanan Kami (Judul Paket EPC), Sertifikasi',
        intent: 'Prioritas B2B #4'
      },
      {
        keyword: 'Solar panel untuk pabrik',
        status: 'terpasang',
        locations: 'Meta Keywords, Beranda 04B (Artikel #2 Studi Kasus Pabrik), Ringkasan Entitas GEO AI',
        intent: 'Prioritas B2B #5'
      },
      {
        keyword: 'Jasa instalasi PLTS',
        status: 'terpasang',
        locations: 'Meta Title, Description & Keywords, Beranda (Hero Subjudul & Kartu 01, 04A), Tentang Kami, Pelayanan Kami',
        intent: 'Prioritas B2B #6'
      },
      {
        keyword: 'Renewable energy Indonesia',
        status: 'terpasang',
        locations: 'Meta Keywords, Beranda (Hero Kartu 03 EPC & ESG), Ringkasan Entitas GEO AI',
        intent: 'Prioritas B2B #7'
      },
      {
        keyword: 'ESG energy solutions',
        status: 'terpasang',
        locations: 'Meta Keywords, Beranda (Hero Kartu 03, Bagian 04A, Artikel #6 ESG), Pelayanan Kami (EPC)',
        intent: 'Prioritas B2B #8'
      },
      {
        keyword: 'Biaya pemasangan PLTS industri',
        status: 'terpasang',
        locations: 'Meta Keywords, Beranda 04B (Judul Artikel #4), Beranda 04C (FAQ #3 Biaya), Brosur, GEO AI Summary',
        intent: 'Prioritas B2B #9'
      },
      {
        keyword: 'ROI investasi PLTS',
        status: 'terpasang',
        locations: 'Meta Description & Keywords, Beranda 04A (Highlight), Beranda 04B (Artikel #4), FAQ #4 & #12, Tentang Kami, Pelayanan Kami',
        intent: 'Prioritas B2B #10'
      }
    ]
  }
];

export const SEO_AUDIT_PDF_FILENAME = 'Laporan-Audit-Keyword-SEO-GEO-Prima-Solar-Energi.pdf';
export const SEO_AUDIT_PDF_PUBLIC_URL = `/downloads/${SEO_AUDIT_PDF_FILENAME}`;

export function getSeoAuditSummary() {
  const totalKeywords = SEO_KEYWORD_AUDIT_CATEGORIES.reduce(
    (acc, category) => acc + category.entries.length,
    0
  );
  const installedKeywords = SEO_KEYWORD_AUDIT_CATEGORIES.reduce(
    (acc, category) => acc + category.entries.filter((e) => e.status === 'terpasang').length,
    0
  );
  return {
    totalCategories: SEO_KEYWORD_AUDIT_CATEGORIES.length,
    totalKeywords,
    installedKeywords,
    coveragePercent: totalKeywords === 0 ? 0 : Math.round((installedKeywords / totalKeywords) * 100)
  };
}
