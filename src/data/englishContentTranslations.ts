import {
  ActivityItem,
  AppLanguage,
  ArticlePost,
  BrochureItem,
  FaqItem,
  GeoBranch,
  PortfolioProject,
  SolarService,
  VideoItem
} from '../types/solar';

export const EXTRA_EN_STRINGS: Record<string, string> = {
  // Navigation & Page Breadcrumbs / Headers
  'Pelayanan Kami': 'Our Services',
  Kegiatan: 'Activities',
  Video: 'Videos',
  Brosur: 'Brochures',
  'Kontak Kami': 'Contact Us',
  'Tentang Kami': 'About Us',
  'Beranda': 'Home',

  // OurServicePage metrics
  'After Sales PLTS': 'Solar After-Sales',
  '263 Titik': '263 Points',
  'O&M & Maintenance PLTS': 'O&M & Solar Maintenance',
  'Sertifikasi Mutu': 'Quality Standard',
  'EPC PLTS Resmi': 'Licensed Solar EPC',
  'Garansi Panel': 'Panel Warranty',
  '+/- 25 Tahun': '+/- 25 Years',
  'Garansi Inverter': 'Inverter Warranty',
  '5 Tahun': '5 Years',
  '+ App Monitoring HP': '+ Mobile App Monitoring',

  // ActivityPage metrics & categories
  Dokumentasi: 'Documentation',
  '8+ Kegiatan': '8+ Field Reports',
  '9+ Kegiatan': '9+ Field Reports',
  'Instalasi Resmi Lapangan': 'Certified Field Installations',
  'Standar Kerja': 'Work Standard',
  'QC & K3 Ketat': 'Strict QC & HSE Safety',
  'Kabel & Proteksi': 'Cables & Protection',
  '100% Khusus PLTS': '100% Dedicated PV',
  'Dukungan Servis': 'Service Support',
  'Seluruh Indonesia': 'Across Indonesia',
  Semua: 'All',
  'Instalasi Atap': 'Rooftop Installation',
  'Komisioning Inverter': 'Inverter Commissioning',
  'Survei Teknis': 'Technical Survey',
  'Serah Terima & O&M': 'Handover & O&M',

  // VideoPage metrics & categories
  'Kampanye Utama': 'Main Campaign',
  'Reduksi Emisi': 'Emission Reduction',
  'Per kWh Listrik Surya': 'Per kWh Solar Generated',
  'Umur Panel': 'Panel Lifespan',
  Monitoring: 'Monitoring',
  'Live App HP': 'Live Mobile App',
  'Garansi Inverter 5 Thn': '5-Yr Inverter Warranty',
  'Video Unggulan': 'Featured Video',
  'Edukasi Energi Bersih': 'Clean Energy Education',
  'Profil & Instalasi': 'Profile & Installation',

  // BrochurePage metrics & types
  'Katalog Visual': 'Visual Catalog',
  'Brosur 1 & 2': 'Brochures 1 & 2',
  'Paket & Spesifikasi': 'Packages & Specs',
  'Dokumen Resmi': 'Official Document',
  'Brosur PDF': 'PDF Brochure',
  'Company Profile PLTS': 'Solar Company Profile',
  'Kajian ROI': 'ROI Study',
  'Proposal PDF': 'PDF Proposal',
  'Simulasi Investasi': 'Investment Simulation',
  '263 Service Point': '263 Service Points',
  'Brosur Visual': 'Visual Brochure',
  'Dokumen PDF': 'PDF Document',
  'Proposal Investasi': 'Investment Proposal',

  // Article & FAQ categories
  'Teknologi Tier-1': 'Tier-1 Technology',
  'Studi Kasus ROI': 'ROI Case Studies',
  'Regulasi PLTS': 'Solar Regulations',
  Teknis: 'Technical',
  'Biaya & ROI': 'Cost & ROI',
  'Regulasi PLN': 'PLN Regulations',
  Garansi: 'Warranty',

  // Testimonial cities, residences & sector names
  'Jakarta Utara (Kantor Pusat)': 'North Jakarta (Head Office)',
  'Fatmawati (Jakarta Selatan)': 'Fatmawati (South Jakarta)',
  'Kediaman Eksekutif Fatmawati': 'Fatmawati Executive Residence',
  'Komplek Tasbih Residence Medan': 'Tasbih Residence Complex Medan',
  'PT. Surabaya Cold Chain Industri': 'PT. Surabaya Cold Chain Industry',
  Residensial: 'Residential',
  Komersial: 'Commercial',
  Industri: 'Industrial'
};

interface ServiceEnTranslation {
  title: string;
  subtitle: string;
  efficiencyBadge: string;
  description: string;
  howItWorks: string[];
  idealFor: string;
  tier1Components: string[];
}

const SERVICE_EN_MAP: Record<string, ServiceEnTranslation> = {
  'srv-ongrid': {
    title: 'On-Grid Rooftop Solar PV — Homes, Offices & Factories',
    subtitle: 'Cut Daytime Monthly Electricity Bills Without Battery Costs',
    efficiencyBadge: '40% – 70% Monthly Bill Savings',
    description:
      'An On-Grid Solar PV system runs in parallel with the utility grid. Ideal for residential homes, office buildings, shopping malls, hotels, and hospitals so daytime electrical loads are powered directly by Tier-1 solar panels.',
    howItWorks: [
      'Grade A / Tier-1 Solar Panels capture sunlight photons from 06:30 to 17:30.',
      'Tier-1 Smart Inverters (5-Year Warranty) convert DC power into utility-synchronized AC power.',
      'Solar electricity automatically prioritizes HVAC chillers, cold storage, production machinery, and lighting.',
      'Equipped with Real-Time Smartphone Monitoring to track daily kWh generation live.'
    ],
    idealFor:
      'Homes >= 2,200 VA, corporate office buildings, shopping malls, hotels, hospitals, as well as schools and government offices.',
    tier1Components: [
      'Grade A / Tier-1 Solar Panels (+/- 25 Years Lifespan)',
      'Tier-1 Smart Inverter (5-Year Warranty + Mobile App Monitoring)',
      'Weatherproof XLPO Dedicated Solar DC Cable',
      'Full Electrical Protection Suite (AC/DC SPD, MCB, Fuse)'
    ]
  },
  'srv-hybrid': {
    title: 'Hybrid Solar PV + Smart Battery (BESS)',
    subtitle: 'Day & Night Electricity Savings + 24/7 Blackout Protection',
    efficiencyBadge: '85% Energy Independence + 24/7 Backup',
    description:
      'Prima Solar Energi’s flagship solution for homes and commercial facilities: combining PLN bill savings with Lithium LiFePO4 battery storage. Surplus daytime solar energy is stored for nighttime consumption or instant outage backup.',
    howItWorks: [
      'Daytime: Sunlight powers home/office loads while simultaneously charging the Lithium LiFePO4 battery.',
      'Nighttime: The battery discharges clean stored solar energy with minimal grid draw.',
      'During Grid Outages: The Hybrid Inverter switches over automatically (< 10 ms) so AC units, refrigerators, servers, and medical equipment stay on.',
      'Protected by multi-layer surge safety gear with full smartphone telemetry.'
    ],
    idealFor:
      'Executive residences, 24-hour hospitals & clinics, server rooms, boutique hotels, and critical government facilities.',
    tier1Components: [
      'Monocrystalline Grade A Tier-1 Solar Modules',
      'Official-Warranty Tier-1 Bi-Directional Hybrid Inverter',
      'High-Cycle Lithium LiFePO4 Battery (> 6,000 Cycles)',
      'AC/DC Protection Panel & Dedicated Solar DC Cabling'
    ]
  },
  'srv-offgrid': {
    title: 'Standalone Off-Grid Solar Power Plant',
    subtitle: '100% Independent Power Generation for Areas Without Utility Grid',
    efficiencyBadge: '100% Energy Independence · Replace Diesel Gensets',
    description:
      'Indonesia’s reliable renewable energy solution for outer islands, plantations, mining sites, eco-resorts, and remote public projects operating 100% independently of both PLN grid lines and costly diesel fuel.',
    howItWorks: [
      'Solar panel arrays harvest maximum solar irradiance throughout the day.',
      'High-efficiency MPPT Solar Charge Controllers regulate charging into the Battery Bank.',
      'Off-Grid Inverters deliver stable 220V/380V 50Hz AC power 24 hours a day.',
      'Backed by PT. Primalayan Citra Mandiri’s nationwide network of 263 authorized service points.'
    ],
    idealFor:
      'Plantations, mining sites, island resorts, remote-area schools, telecom BTS towers, and solar water pumping.',
    tier1Components: [
      'High-Efficiency Grade A Tier-1 Solar Modules',
      'Industrial MPPT Charge Controller & Off-Grid Inverter',
      'Deep-Cycle Industrial Lithium Battery Bank',
      'Dedicated PV Cabling & Lightning-Safe Grounding System'
    ]
  },
  'srv-industrial': {
    title: 'Industrial Solar EPC Indonesia — Factories & Warehouses',
    subtitle: 'Industrial Solar Systems, Manufacturing Renewable Energy & ESG Solutions',
    efficiencyBadge: 'ROI 3.5 – 4.5 Years · ISO 9001:2015 Standard',
    description:
      'End-to-end licensed Solar EPC Indonesia services covering technical site surveys, load profiling, engineering design, and compliant installations for factories, cold storage facilities, and logistics warehouses across Indonesia.',
    howItWorks: [
      'Technical site survey, kVA/kWh load profile audit, PVsyst yield design, and full CAPEX/ROI investment modeling (100 kWp to 5 MWp+).',
      'Complete regulatory & licensing handling (SLO, NIDI, and Green Building ESG compliance documentation).',
      'HSE-certified engineering execution using BloombergNEF Tier-1 photovoltaic modules and inverters.',
      'Long-term O&M, preventive maintenance, and thermal inspection via 263 nationwide PT. Primalayan Citra Mandiri service points.'
    ],
    idealFor:
      'Industrial estates (Cikarang, Karawang, Bekasi, Surabaya, Semarang), logistics warehouses, F&B/textile/automotive manufacturing, cold storage, and corporate ESG sites.',
    tier1Components: [
      'BloombergNEF Tier-1 PV Modules (550Wp–620Wp)',
      'Three-Phase Industrial Smart Inverters + Live SCADA',
      'TUV-Certified Solar DC Cables & IP66 Combiner Boxes',
      'Full Industrial Electrical Protection & Lightning Arresters'
    ]
  }
};

interface ProjectEnTranslation {
  title: string;
  clientType: string;
  city: string;
  panelBrand: string;
  inverterBrand: string;
  summary: string;
}

const PROJECT_EN_MAP: Record<string, ProjectEnTranslation> = {
  'prj-1': {
    title: 'Commercial & Office Building Rooftop Solar PV – Jakarta',
    clientType: 'Commercial',
    city: 'Jakarta',
    panelBrand: 'Tier-1 Monocrystalline 550Wp (25-Yr Warranty)',
    inverterBrand: 'Tier-1 Smart Inverter + Live App Monitoring',
    summary:
      'On-Grid rooftop solar PV installation on a Jakarta corporate building to slash daytime HVAC chiller and office electrical loads.'
  },
  'prj-2': {
    title: 'Industrial Warehouse & Manufacturing Facility – Cikarang, Bekasi',
    clientType: 'Industrial',
    city: 'Bekasi',
    panelBrand: 'LONGi / Trina Grade A Tier-1 575Wp',
    inverterBrand: 'Sungrow / Huawei Industrial 3-Phase Inverter',
    summary:
      'Installation of 782 Grade A solar modules with dedicated XLPO solar cables and full electrical protection for factory cost efficiency.'
  },
  'prj-3': {
    title: 'Executive Villa & Residence Hybrid Solar PV – Bali',
    clientType: 'Residential',
    city: 'Bali',
    panelBrand: 'Grade A Tier-1 Half-Cut Mono 550Wp',
    inverterBrand: 'Tier-1 Hybrid Inverter + 20kWh LiFePO4 Battery',
    summary:
      'Hybrid Solar PV system with smart battery storage ensuring 24/7 uninterrupted power supply while slashing monthly utility bills.'
  },
  'prj-4': {
    title: 'Modern Residence Fatmawati & Smart Home Monitoring',
    clientType: 'Residential',
    city: 'Fatmawati (South Jakarta)',
    panelBrand: 'Grade A Monocrystalline 550Wp',
    inverterBrand: 'Smart Hybrid Inverter (5-Year Warranty)',
    summary:
      'Clean architectural installation using dedicated solar cables and multi-layer electrical safety gear, monitored live via homeowner smartphone.'
  }
};

interface ActivityEnTranslation {
  title: string;
  category: string;
  date: string;
  capacityKwp: string;
  description: string;
  technicalHighlights: string[];
}

const ACTIVITY_EN_MAP: Record<string, ActivityEnTranslation> = {
  'act-1': {
    title: 'Anodized Mounting Rail & Grade A Solar Array Rooftop Installation',
    category: 'Rooftop Installation',
    date: 'Field Documentation #01',
    capacityKwp: '50 kWp Commercial',
    description:
      'Trained engineers from PT. Primalayan Citra Mandiri install anodized aluminum mounting rails and Grade A Tier-1 solar modules at precision tilt angles for maximum year-round irradiance capture.',
    technicalHighlights: [
      'Grade A Solar Panels with +/- 25-year operational lifespan',
      'Wind-resistant & corrosion-proof mounting structure',
      'ISO 9001:2015 leak-free rooftop installation standard'
    ]
  },
  'act-2': {
    title: 'AC/DC Protection Panel Assembly & Tier-1 Inverter Commissioning',
    category: 'Inverter Commissioning',
    date: 'Field Documentation #02',
    capacityKwp: '33 kWp On-Grid',
    description:
      'Installation of 5-year-warranty Tier-1 inverters complete with comprehensive electrical safety gear (DC/AC Surge Protection Devices, MCB, DC Fuse) and Wi-Fi setup for live smartphone telemetry.',
    technicalHighlights: [
      'Official 5-year Tier-1 inverter warranty',
      'Tested AC/DC surge & circuit protection panel',
      'Real-time monitoring app connected to client smartphone'
    ]
  },
  'act-3': {
    title: 'Dedicated Solar DC Cabling & Conduit Tray Management',
    category: 'Rooftop Installation',
    date: 'Field Documentation #03',
    capacityKwp: '110 kWp Industrial',
    description:
      'Routing UV-resistant double-insulated Solar DC XLPO cables inside protective conduits for exceptional heat resistance, minimal voltage drop, and decades of reliable service.',
    technicalHighlights: [
      'TUV-certified dedicated Solar DC XLPO cabling',
      'Tropical rainproof IP68 MC4 connectors',
      'Minimal voltage drop & maximum insulation safety'
    ]
  },
  'act-4': {
    title: 'Residential Hybrid Solar PV + Battery Bank Commissioning',
    category: 'Inverter Commissioning',
    date: 'Field Documentation #04',
    capacityKwp: '10 kWp Hybrid Off-Grid',
    description:
      'Seamless integration of a Hybrid Solar PV system with lithium battery storage for a modern home, keeping household power running with zero interruption during grid blackouts.',
    technicalHighlights: [
      'Automatic switchover backup during PLN blackouts',
      'Day and night electricity bill savings',
      'Architectural mounting integrated neatly with home roof'
    ]
  },
  'act-5': {
    title: 'Rooftop Technical Survey, Shading Study & Load Profile Audit',
    category: 'Technical Survey',
    date: 'Field Documentation #05',
    capacityKwp: '25 kWp Commercial',
    description:
      'Pre-installation engineering audit: measuring usable roof area, solar azimuth, structural load capacity, shading factors, and daytime kWh consumption profiles.',
    technicalHighlights: [
      'High-precision kWh yield & ROI payback simulation',
      'MDP/SDP electrical distribution tie-in inspection',
      'Custom system sizing tailored to client budget'
    ]
  },
  'act-6': {
    title: 'Large-Scale Factory & Logistics Warehouse Rooftop Solar Deployment',
    category: 'Rooftop Installation',
    date: 'Field Documentation #06',
    capacityKwp: '250 kWp Industrial',
    description:
      'Deployment of hundreds of Grade A solar modules across an industrial metal roof without disrupting factory production below, executed by HSE-certified technicians.',
    technicalHighlights: [
      'Reduces indoor ambient roof temperature by 3–4°C',
      'Cuts daytime peak electricity charges by up to 65%',
      'Full SLO & NIDI regulatory grid compliance'
    ]
  },
  'act-7': {
    title: 'Infrared Thermal Imaging & PV String Quality Control Inspection',
    category: 'Handover & O&M',
    date: 'Field Documentation #07',
    capacityKwp: '15 kWp Hybrid Villa',
    description:
      'Prior to handover, every solar string and junction box undergoes electrical curve testing and infrared thermal inspection to guarantee 100% peak performance.',
    technicalHighlights: [
      'Zero hot-spot verification across every solar cell',
      'Voc open-circuit voltage & Isc short-circuit testing',
      'ISO 9001:2015 PT. Primalayan Citra Mandiri QC Sign-Off'
    ]
  },
  'act-8': {
    title: 'System Handover & Smartphone Telemetry App Training',
    category: 'Handover & O&M',
    date: 'Field Documentation #08',
    capacityKwp: '40 kWp Commercial',
    description:
      'Onboarding clients to monitor daily solar generation, Rupiah savings, and inverter diagnostics directly on their smartphones—backed by 263 authorized service points.',
    technicalHighlights: [
      'Hands-on walkthrough of iOS & Android live monitoring app',
      'Backed by 263 nationwide authorized service points',
      'Scheduled preventive maintenance by local branch engineers'
    ]
  }
};

interface VideoEnTranslation {
  title: string;
  subtitle: string;
  category: string;
  description: string;
  keyTakeaways: string[];
}

const VIDEO_EN_MAP: Record<string, VideoEnTranslation> = {
  'vid-1': {
    title: 'Save Our Earth, Save Our Life — Prima Solar Energi Clean Energy Transition',
    subtitle: 'Official Campaign on Harnessing Solar Energy for Indonesia’s Green Future',
    category: 'Featured Video',
    description:
      'Discover how Rooftop Solar Power Plants (PLTS) not only cut monthly electricity bills by tens of millions of Rupiah, but also protect our planet from coal carbon emissions for future generations.',
    keyTakeaways: [
      'Abundant year-round Indonesian solar irradiance (4.5 – 5.1 peak sun hours/day).',
      'Every kWp of Solar PV eliminates hundreds of kilograms of CO2 greenhouse emissions.',
      'A smart investment combining long-term financial returns with environmental stewardship.'
    ]
  },
  'vid-2': {
    title: 'Prima Solar Energi Profile & Solar Solutions — PT. Primalayan Citra Mandiri',
    subtitle: 'Tier-1 Component Excellence, Licensed EPC Execution & 263 Nationwide Service Points',
    category: 'Profile & Installation',
    description:
      'A complete overview of Prima Solar Energi advantages: Grade A/Tier-1 panels with +/- 25-year lifespan, 5-year-warranty Tier-1 inverters with smartphone monitoring, dedicated PV cables, and full electrical protection.',
    keyTakeaways: [
      'Backed by PT. Primalayan Citra Mandiri’s experience since 2008 (ISO 9001:2015).',
      'Indonesia’s broadest after-sales network across 263 authorized service points.',
      'Full range of On-Grid, Off-Grid, and Hybrid architectures tailored to your needs.'
    ]
  }
};

interface BrochureEnTranslation {
  title: string;
  subtitle: string;
  type: string;
  highlights: string[];
  packageSpecs: {
    capacity: string;
    panels: string;
    inverter: string;
    estimatedOutput: string;
    targetBuilding: string;
  }[];
}

const BROCHURE_EN_MAP: Record<string, BrochureEnTranslation> = {
  'brc-1': {
    title: 'Brochure 1 — Residential & Hybrid Off-Grid Rooftop Solar Package Catalog',
    subtitle: 'kWp Sizing Guide, Monthly Savings Estimates & Home/Office Installation Blueprints',
    type: 'Visual Brochure',
    highlights: [
      'Solar package lineup from 2.2 kWp, 3.3 kWp, 5.5 kWp, 10 kWp up to 20 kWp+',
      'Visual schematics for On-Grid, Off-Grid, and Hybrid Battery systems',
      'Monthly electricity bill savings simulations and required roof area benchmarks',
      'Directory of 14 official Prima Solar Energi branches across Indonesia'
    ],
    packageSpecs: [
      {
        capacity: '3.3 kWp Residential Package',
        panels: '6x Grade A Tier-1 550Wp Solar Panels',
        inverter: '3kW Tier-1 Smart Inverter + Mobile Monitoring App',
        estimatedOutput: '~420 – 480 kWh / Month',
        targetBuilding: 'Homes with 3,500 VA – 5,500 VA Utility Capacity'
      },
      {
        capacity: '5.5 kWp Smart Hybrid Package',
        panels: '10x Grade A Tier-1 550Wp Solar Panels',
        inverter: '5kW Hybrid Inverter + 5kWh/10kWh LiFePO4 Battery',
        estimatedOutput: '~700 – 810 kWh / Month + Anti-Blackout Backup',
        targetBuilding: 'Executive Residences / Shophouses / Medical Clinics'
      },
      {
        capacity: '11 kWp Commercial Package',
        panels: '20x Grade A Tier-1 550Wp Solar Panels',
        inverter: '10kW 3-Phase Tier-1 Smart Inverter',
        estimatedOutput: '~1,450 – 1,620 kWh / Month',
        targetBuilding: 'Offices, Showrooms & Commercial Buildings'
      }
    ]
  },
  'brc-2': {
    title: 'Brochure 2 — Tier-1 Component Specs, PV Cabling & Electrical Protection',
    subtitle: 'Grade A Material Engineering Details for Safety & +/- 25-Year Durability',
    type: 'Visual Brochure',
    highlights: [
      'Grade A / Tier-1 Monocrystalline Solar Module specs (+/- 25-year lifespan)',
      '5-Year Warranty Tier-1 Inverter specifications with Smartphone Live Telemetry',
      'Weatherproof TUV-certified Solar DC (XLPO) cabling standards',
      'Complete Electrical Safety Protection (AC/DC Lightning SPD, MCB, Fuse & Grounding)'
    ],
    packageSpecs: [
      {
        capacity: 'Grade A Tier-1 Solar Module',
        panels: '> 21.5% Cell Efficiency Half-Cut Monocrystalline',
        inverter: '3.2mm Anti-Reflective Tempered Glass · IP68 Junction Box',
        estimatedOutput: '+/- 25-Year Linear Performance Warranty',
        targetBuilding: 'Rated for 2,400 Pa Wind Load & Tropical Climate'
      },
      {
        capacity: 'Tier-1 Smart Inverter',
        panels: 'Up to 98.6% Maximum Conversion Efficiency',
        inverter: '5-Year Official Warranty + Wi-Fi Monitoring App',
        estimatedOutput: 'AFCI Arc Protection, Anti-Islanding & IP65/IP66',
        targetBuilding: 'Live Monitoring via iOS & Android'
      }
    ]
  },
  'brc-3': {
    title: 'Main Brochure — Company Profile & Complete Solar Solutions (PDF)',
    subtitle: 'Official PT. Primalayan Citra Mandiri Profile (ISO 9001:2015 & 263 Service Points)',
    type: 'PDF Document',
    highlights: [
      'Full company profile of PT. Primalayan Citra Mandiri since 2008 & ISO 9001:2015',
      '5 Core Reasons to Choose Prima Solar Energi (Reputation, 263 Service Points, Experience, ISO, Legal Compliance)',
      'Global brand partner portfolio & national project documentation',
      'Complete addresses & official WhatsApp hotlines for 14 branches nationwide'
    ],
    packageSpecs: []
  },
  'brc-4': {
    title: 'Standard Proposal — Investment, ROI Simulation & Solar Engineering (PDF)',
    subtitle: 'Quotation Template & Savings Feasibility Analysis for Homes, Offices & Factories',
    type: 'Investment Proposal',
    highlights: [
      'Sample monthly savings curve calculations & Payback Period (ROI) projections',
      'Bill of Quantities (BoQ) breakdown of Tier-1 components & EPC milestones',
      '25-year performance warranty, product warranty & after-sales O&M coverage',
      'Complimentary site survey & official utility licensing procedures'
    ],
    packageSpecs: []
  }
};

interface ArticleEnTranslation {
  title: string;
  category: string;
  publishedDate: string;
  author: string;
  tags?: string[];
  excerpt: string;
  content: string;
}

const ARTICLE_EN_MAP: Record<string, ArticleEnTranslation> = {
  'art-1': {
    title: 'Complete Guide to Industrial Solar PV: EPC Strategy, Sizing & Plant Efficiency',
    category: 'Tier-1 Technology',
    publishedDate: 'October 12, 2026',
    author: 'EPC Engineering Team – PT. Primalayan Citra Mandiri',
    tags: ['Industrial Solar', 'Factory Rooftop PV', 'Solar EPC', 'West Java'],
    excerpt:
      'B2B engineering blueprint for deploying industrial solar PV on factories, cold storage facilities, and warehouses targeting 40%–70% electricity savings.',
    content:
      'Installing rooftop solar PV across factories and industrial estates in Jakarta, Cikarang, and West Java slashes daytime operating electricity costs dramatically. Systems sized from 100 kWp to 1 MWp generate an average of 130,000 to 1,350,000 kWh annually while lowering indoor roof temperatures by 3–4°C. As an ISO 9001:2015 certified Indonesian Solar EPC, Prima Solar Energi engineers systems with Grade A Tier-1 modules (+/- 25 years), TUV XLPO DC cables, surge protection, and 263 nationwide service points.'
  },
  'art-2': {
    title: 'Case Study: Power Savings on a 450 kWp Factory & 120 kWp Jakarta Office',
    category: 'ROI Case Studies',
    publishedDate: 'October 19, 2026',
    author: 'Energy Audit Division – Prima Solar Energi',
    tags: ['Solar Case Study', 'Solar ROI', 'Cikarang', 'Office Building'],
    excerpt:
      'Verified factory electricity savings in Cikarang (IDR 82.5M/month) and a Jakarta commercial office tower (IDR 24.8M/month) using Tier-1 Solar PV.',
    content:
      'At a 450 kWp manufacturing and warehouse facility in Cikarang – Bekasi, 782 Grade A solar panels generate ~57,375 kWh/month, trimming PLN bills by IDR 82,500,000/month and cutting 512 Tons of CO2 annually. Similarly, a 120 kWp commercial office installation in Jakarta saves IDR 24,800,000/month with a 3.8-year payback period—ideal for plants, 250 kWp cold storage hubs in Surabaya, malls, and hospitals.'
  },
  'art-3': {
    title: 'Solar PV vs. PLN Utility Grid: Tariff, Stability & 25-Year Cost Analysis',
    category: 'ROI Case Studies',
    publishedDate: 'October 25, 2026',
    author: 'Energy Advisory Division – Prima Solar Energi',
    excerpt:
      'Comparing Solar PV Levelized Cost of Electricity (~IDR 520–650/kWh) against commercial & industrial utility tariffs (IDR 1,444–1,699/kWh).',
    content:
      'Over a 25-year operating horizon, the effective Levelized Cost of Electricity (LCOE) from a Grade A Tier-1 Solar PV system is only around IDR 520–650 per kWh—over 60% cheaper than standard commercial and industrial PLN tariffs (IDR 1,444–1,699/kWh). Combined with a Hybrid LiFePO4 battery system, both factories and residences gain 24/7 blackout resilience.'
  },
  'art-4': {
    title: 'How to Calculate Solar ROI & Industrial Installation Cost (100 kWp Benchmark)',
    category: 'ROI Case Studies',
    publishedDate: 'November 1, 2026',
    author: 'Finance & Engineering Team – Prima Solar Energi',
    excerpt:
      'Practical sizing formula for solar panel capacity, 100 kWp CAPEX breakdown, and Payback Period (ROI) calculation.',
    content:
      'As an engineering benchmark, a 100 kWp industrial On-Grid solar installation typically ranges between IDR 1.15 Billion and IDR 1.32 Billion depending on roof structure and protection architecture. With Indonesia’s average 4.5 Peak Sun Hours/day, a 100 kWp array generates ~11,475 kWh/month, saving ~IDR 19.5M/month (IDR 234M/year)—achieving full payback in 4–4.8 years followed by 20+ years of virtually free clean electricity.'
  },
  'art-5': {
    title: 'Indonesia Solar Regulations Update: Permen ESDM No. 2/2024, Quotas, SLO & NIDI',
    category: 'Solar Regulations',
    publishedDate: 'November 6, 2026',
    author: 'Compliance & Licensing Division – PT. Primalayan Citra Mandiri',
    excerpt:
      'Official permitting guide for factory, commercial, school, and residential rooftop solar compliance with the Ministry of Energy & PLN rules.',
    content:
      'Under Indonesia’s latest Rooftop Solar Regulation (Permen ESDM No. 2/2024), grid-tied solar installations are no longer capped at 100% of contracted VA capacity when aligned with regional quota windows and zero-export/grid-tie standards. PT. Primalayan Citra Mandiri handles official NIDI registration, SLO (Operation Worthiness Certificate), and PLN technical documentation end-to-end.'
  },
  'art-6': {
    title: 'Corporate ESG & Solar PV: Meeting Green Building & Sustainability Standards',
    category: 'Tier-1 Technology',
    publishedDate: 'November 10, 2026',
    author: 'B2B Corporate Sustainability Desk',
    excerpt:
      'How corporate solar adoption boosts ESG audit scores, Green Building Indonesia certification, and export manufacturing competitiveness.',
    content:
      'Global buyers and multinational supply chains increasingly require verified ESG disclosures and Scope 2 carbon reductions. Through commercial solar installations and ESG energy solutions from Prima Solar Energi, offices, malls, hotels, hospitals, and industrial estates earn Green Building Indonesia credits while reducing operating expenses.'
  },
  'art-7': {
    title: 'Industrial Decarbonization: Cutting Scope 2 Emissions Without Halting Production',
    category: 'Tier-1 Technology',
    publishedDate: 'November 14, 2026',
    author: 'Renewable Energy Engineering Team – Prima Solar Energi',
    excerpt:
      'Practical steps for manufacturers to slash CO2 emissions with industrial solar systems without disrupting daily production lines.',
    content:
      'Industrial decarbonization with rooftop solar is the most cost-effective way to abate Scope 2 emissions by 0.85 kg CO2 per solar kWh generated. A 500 kWp industrial solar array avoids roughly 570 Tons of CO2 per year—equivalent to planting 25,650 mature trees every single year.'
  },
  'art-8': {
    title: 'Net Zero Emission Roadmap: Phased Solar PV & BESS Strategy in Indonesia',
    category: 'Solar Regulations',
    publishedDate: 'November 20, 2026',
    author: 'Indonesia Renewable Energy Strategy Team',
    excerpt:
      'Step-by-step corporate roadmap toward Net Zero 2060 combining industrial On-Grid PV, Hybrid BESS storage, and continuous energy audits.',
    content:
      'Reaching corporate Net Zero starts by utilizing every square meter of warehouse, factory, and carport roof space. Together with PT. Primalayan Citra Mandiri—an official partner of Tier-1 solar manufacturers—enterprises can track verified annual emission reductions via real-time telemetry dashboards.'
  }
};

interface FaqEnTranslation {
  question: string;
  answer: string;
  category: string;
}

const FAQ_EN_MAP: Record<string, FaqEnTranslation> = {
  'faq-geo-1': {
    question: 'What is a Solar Power Plant (PLTS / Solar PV)?',
    answer:
      'PLTS (Pembangkit Listrik Tenaga Surya / Solar PV) is a renewable power generation system that converts sunlight photons directly into electricity using photovoltaic solar panels and inverters. Systems can be installed on residential roofs, offices, hotels, hospitals, schools, government facilities, and industrial factory rooftops.',
    category: 'Technical'
  },
  'faq-geo-2': {
    question: 'How does a Solar PV system work?',
    answer:
      'A Solar PV system operates in 4 stages: (1) Grade A Tier-1 rooftop solar panels absorb sunlight and generate DC electricity; (2) DC current flows safely through TUV XLPO solar cables and SPD/MCB protection boxes into a Tier-1 inverter; (3) The inverter converts DC into grid-synchronized AC power (220V/380V); (4) Clean power directly runs AC chillers, lighting, and machinery, or charges Lithium batteries (Hybrid/Off-Grid) with live smartphone monitoring.',
    category: 'Technical'
  },
  'faq-geo-3': {
    question: 'How much does a Solar PV installation cost?',
    answer:
      'Installation cost depends on system capacity (kWp) and architecture. Residential On-Grid rooftop packages start around IDR 13M/kWp (approx. IDR 43–72 million for 3.3–5.5 kWp). Industrial 100 kWp installations typically range from IDR 1.15B – IDR 1.32B with significantly lower per-kWp unit pricing at larger utility scales.',
    category: 'Cost & ROI'
  },
  'faq-geo-4': {
    question: 'What is the ROI of a Solar PV investment?',
    answer:
      'Average annual ROI ranges from 18% to 26% per year—outperforming conventional deposits. For commercial and industrial buildings operating during daytime hours, On-Grid solar achieves an effective electricity cost of only ~IDR 550/kWh across a 25-year panel lifespan.',
    category: 'Cost & ROI'
  },
  'faq-geo-5': {
    question: 'Is Solar PV suitable for factories and warehouses?',
    answer:
      'Yes, it is ideal. Manufacturing plants, cold storage, and logistics warehouses consume peak electricity between 07:00 and 17:00—aligning perfectly with peak solar irradiance. Factory rooftop solar cuts daytime power bills by 40%–70%, cools indoor under-roof temperatures by 3–4°C, and strengthens corporate ESG compliance.',
    category: 'Cost & ROI'
  },
  'faq-geo-6': {
    question: 'How long is the Solar PV payback period?',
    answer:
      'Average payback periods for On-Grid factories, warehouses, and office buildings are 3.5 to 4.8 years, and 4.5 to 6 years for residential systems. After payback, you enjoy nearly free clean electricity for the remaining +/- 20 years of system life.',
    category: 'Cost & ROI'
  },
  'faq-geo-7': {
    question: 'How much electricity bill savings can Solar PV deliver?',
    answer:
      'On-Grid systems reduce monthly PLN electricity bills by 40% to 70%, while Hybrid battery systems can achieve 85%+ energy independence. Verified Prima Solar Energi projects include a 450 kWp Bekasi factory saving IDR 82.5M/month and a 120 kWp Jakarta office saving IDR 24.8M/month.',
    category: 'Cost & ROI'
  },
  'faq-geo-8': {
    question: 'What is the difference between On-Grid, Off-Grid, and Hybrid Solar?',
    answer:
      'On-Grid runs in parallel with PLN without batteries—delivering the lowest upfront cost and fastest ROI for daytime loads. Off-Grid operates 100% independently using a Lithium battery bank for locations without grid access. Hybrid combines both: synchronized with PLN plus automatic LiFePO4 battery backup during blackouts.',
    category: 'Technical'
  },
  'faq-geo-9': {
    question: 'Can Solar PV reduce carbon emissions for ESG reporting?',
    answer:
      'Yes. Every 1 kWh generated offsets roughly 0.85 kg of CO2 emissions from fossil fuel plants. A 100 kWp industrial array prevents 115–130 Tons of CO2 per year—equivalent to planting over 5,200 trees annually for ESG and Net Zero targets.',
    category: 'PLN Regulations'
  },
  'faq-geo-10': {
    question: 'How do you calculate how many solar panels a building needs?',
    answer:
      'Divide your monthly kWh consumption by local yield factor (30 days x Peak Sun Hours 4.3–5.1 hrs x 0.85 system efficiency). For example, an IDR 17M/month bill (~10,000 kWh) targeting 70% daytime offset needs roughly 60 kWp (~110 x 550Wp panels, ~284 m² roof area). Test your exact numbers using our interactive ROI Calculator on the Home page.',
    category: 'Technical'
  },
  'faq-geo-11': {
    question: 'What does Tier-1 mean in Solar PV?',
    answer:
      'Tier-1 is BloombergNEF (BNEF)’s independent bankability classification awarded only to top global module and inverter manufacturers (such as LONGi, Trina Solar, Huawei, and Sungrow) with automated manufacturing, ultra-low degradation (<0.4%/year), and bank-backed +/- 25-year linear performance warranties.',
    category: 'Technical'
  },
  'faq-geo-12': {
    question: 'How is Solar PV ROI percentage calculated?',
    answer:
      'Annual ROI (%) = (Annual Power Savings ÷ Total CAPEX) × 100%, and Payback Period = Total CAPEX ÷ Annual Savings. For a 100 kWp industrial plant costing ~IDR 1.25B and saving ~IDR 285M/year, annual ROI is ~22.8% with payback in ~4.3 years across a 25-year lifespan.',
    category: 'Cost & ROI'
  },
  'faq-geo-13': {
    question: 'Can Solar PV replace PLN utility electricity completely?',
    answer:
      'Yes—an Off-Grid system sized with sufficient Lithium LiFePO4 battery capacity replaces utility power 100% for remote sites, islands, plantations, or villas. Urban homes and factories with stable grid connections typically choose On-Grid or Hybrid for the best financial ROI.',
    category: 'Technical'
  },
  'faq-geo-14': {
    question: 'How should solar panels be cleaned for peak performance?',
    answer:
      'Rinse module glass with clean ambient-temperature water early morning or late afternoon using a soft non-abrasive sponge or squeegee—never use high-pressure jets or harsh chemicals. For factories and commercial roofs, Prima Solar Energi offers scheduled O&M maintenance every 3–6 months including thermal scans.',
    category: 'Warranty'
  },
  'faq-geo-15': {
    question: 'How does a solar inverter work?',
    answer:
      'The inverter is the brain of the PV system, converting direct current (DC) from solar arrays into grid-ready alternating current (AC 220V/380V). Modern Tier-1 inverters include MPPT energy optimization, automatic anti-islanding grid safety compliance, and built-in Wi-Fi telemetry.',
    category: 'Technical'
  },
  'faq-geo-16': {
    question: 'Can solar panels be ground-mounted instead of on a roof?',
    answer:
      'Yes. Ground-Mounted Solar PV utilizes hot-dip galvanized anti-corrosion steel racking on concrete or ground-screw foundations—ideal for industrial plants with open land, estates, villas, and government campuses seeking optimal tilt angles.',
    category: 'Technical'
  },
  'faq-geo-17': {
    question: 'Can Solar PV systems include battery storage?',
    answer:
      'Yes. You can configure either a Hybrid system (grid-connected + Lithium LiFePO4 battery bank) or a 100% standalone Off-Grid system so daytime solar power keeps running appliances overnight and during utility blackouts.',
    category: 'Technical'
  },
  'faq-geo-18': {
    question: 'Can Solar PV make my home or factory blackout-free?',
    answer:
      'Yes. With a Hybrid Solar PV + LiFePO4 battery bank featuring sub-10ms Automatic Transfer Switching (or standalone Off-Grid), critical equipment, AC systems, and servers remain powered continuously during PLN grid outages.',
    category: 'Technical'
  },
  'faq-geo-19': {
    question: 'How long is the Solar PV warranty?',
    answer:
      'Prima Solar Energi provides multi-tier official coverage: +/- 25-year linear performance warranty on Grade A Tier-1 panels, 12-year product warranty, 5-year official Tier-1 inverter warranty with mobile monitoring, 5–10 year Lithium battery warranty, and nationwide support across 263 service points.',
    category: 'Warranty'
  },
  'faq-geo-20': {
    question: 'Can Solar PV systems be custom-engineered?',
    answer:
      'Yes. Every installation is custom-engineered via site surveys, PVsyst irradiance simulations, structural inspections, and kWh load profile audits tailored to F&B, textile, automotive, plastics, cold storage, warehouse, or residential budgets.',
    category: 'Technical'
  },
  'faq-geo-21': {
    question: 'Do solar panels still produce electricity on cloudy or rainy days?',
    answer:
      'Yes. Grade A Monocrystalline modules capture diffuse daylight even in rain or clouds—typically generating 10% to 25% of peak capacity while rain naturally rinses panel glass. All outdoor modules and MC4 connectors carry IP67/IP68 weatherproof ratings.',
    category: 'Technical'
  },
  'faq-geo-22': {
    question: 'Can Solar PV replace diesel generators on remote sites?',
    answer:
      'Yes. For plantations, islands, mining camps, or palm oil mills without reliable grid power, an Off-Grid Solar + Lithium BESS installation eliminates noisy, costly diesel generators 24/7.',
    category: 'Technical'
  },
  'faq-geo-23': {
    question: 'How long does Solar PV installation take?',
    answer:
      'Residential installations (3–15 kWp) take just 2 to 5 working days on site after engineering sign-off. Commercial & industrial EPC deployments (50 kWp – 500 kWp+ including SLO and NIDI licensing) take 3 to 8 weeks end-to-end.',
    category: 'PLN Regulations'
  },
  'faq-geo-24': {
    question: 'Who benefits most from adding a Lithium battery bank?',
    answer:
      'Batteries (Hybrid or Off-Grid) are ideal for (1) cold storage, hospitals, clinics, and data servers requiring flicker-free backup; (2) estates, plantations, and island resorts without stable PLN power; and (3) modern homes seeking 24-hour energy savings and outage protection.',
    category: 'Technical'
  },
  'faq-1': {
    question: 'What are the core hardware standards used by Prima Solar Energi?',
    answer:
      '1) Grade A / Tier-1 solar modules rated for +/- 25 years. 2) Tier-1 smart inverters with a 5-year official warranty and live smartphone monitoring. 3) Dedicated UV-resistant Solar DC XLPO cabling for maximum durability. 4) Complete AC/DC electrical surge protection for building safety.',
    category: 'Technical'
  },
  'faq-2': {
    question: 'Why choose Prima Solar Energi (PT. Primalayan Citra Mandiri)?',
    answer:
      'Established in 2008 (>14–18 years track record), ISO 9001:2015 certified, trusted national service partner for global brands (Canon, Lenovo, Asus, MSI), fully licensed Solar EPC, and backed by 263 authorized service points across Indonesia.',
    category: 'Warranty'
  },
  'faq-4': {
    question: 'Where are Prima Solar Energi’s official branches located?',
    answer:
      'Our Head Office is at Ruko Grand Boutique Center Blok B No. 3-4, Jl. Mangga Dua Raya, North Jakarta, supported by 14 official branches across Balikpapan, Manado, Surabaya, Bali, Semarang, Palembang, Medan, Makassar, Bekasi, Bandung, Padang, Kendari, and Ambon.',
    category: 'PLN Regulations'
  }
};

interface BranchEnTranslation {
  city: string;
  province: string;
  address: string;
  localSeoTitle: string;
  localSeoDescription: string;
}

const BRANCH_EN_MAP: Record<string, BranchEnTranslation> = {
  'geo-jkt-hq': {
    city: 'North Jakarta (Head Office)',
    province: 'DKI Jakarta',
    address: 'Ruko Grand Boutique Center Blok B No. 3-4, Jl. Mangga Dua Raya, North Jakarta 14430',
    localSeoTitle: 'Prima Solar Energi North Jakarta HQ – Licensed Rooftop Solar EPC',
    localSeoDescription:
      'Head office of PT. Primalayan Citra Mandiri (Prima Solar Energi) in Mangga Dua Raya, North Jakarta. Delivering On-Grid, Off-Grid & Hybrid solar installations.'
  },
  'geo-bekasi': {
    city: 'Bekasi',
    province: 'West Java',
    address: 'Official Branch of Prima Solar Energi Bekasi City & Cikarang Industrial Estate',
    localSeoTitle: 'Factory & Residential Solar PV Contractor Bekasi Cikarang – Prima Solar Energi',
    localSeoDescription:
      'Tier-1 rooftop solar installation for Cikarang, Jababeka, MM2100 industrial estates and residential homes in Bekasi.'
  },
  'geo-bandung': {
    city: 'Bandung',
    province: 'West Java',
    address: 'Official Branch of Prima Solar Energi Bandung City, West Java',
    localSeoTitle: 'Solar Panel Installation Bandung & West Java – Prima Solar Energi',
    localSeoDescription:
      'On-Grid and Hybrid Solar PV engineering for residences, hotels, campuses, and textile manufacturers across Greater Bandung.'
  },
  'geo-semarang': {
    city: 'Semarang',
    province: 'Central Java',
    address: 'Official Branch of Prima Solar Energi Semarang City, Central Java',
    localSeoTitle: 'Solar EPC Contractor Semarang & Central Java – Prima Solar Energi',
    localSeoDescription:
      'Rooftop solar EPC services for Semarang, Kendal, Solo, and Yogyakarta industrial estates with official PT. Primalayan Citra Mandiri warranty.'
  },
  'geo-surabaya': {
    city: 'Surabaya',
    province: 'East Java',
    address: 'Official Branch of Prima Solar Energi Surabaya City, East Java',
    localSeoTitle: 'Solar Panel Installation Surabaya & East Java – Prima Solar Energi',
    localSeoDescription:
      'Harness East Java’s high 4.9 PSH solar irradiance across Surabaya, Sidoarjo, and Gresik with Tier-1 Solar PV systems.'
  },
  'geo-bali': {
    city: 'Bali',
    province: 'Bali & Nusa Tenggara',
    address: 'Official Branch of Prima Solar Energi Denpasar, Bali',
    localSeoTitle: 'Villa, Resort & Hotel Solar Panel Contractor Bali – Prima Solar Energi',
    localSeoDescription:
      'Hybrid and On-Grid Solar PV solutions tailored for luxury villas, eco-resorts, beach clubs, and commercial properties across Bali.'
  },
  'geo-medan': {
    city: 'Medan',
    province: 'North Sumatra',
    address: 'Official Branch of Prima Solar Energi Medan City, North Sumatra',
    localSeoTitle: 'Solar EPC Contractor Medan & North Sumatra – Prima Solar Energi',
    localSeoDescription:
      'On-Grid, Off-Grid, and Hybrid solar installations for homes, commercial offices, and processing plants in Medan and North Sumatra.'
  },
  'geo-padang': {
    city: 'Padang',
    province: 'West Sumatra',
    address: 'Official Branch of Prima Solar Energi Padang City, West Sumatra',
    localSeoTitle: 'Solar Panel Installation Padang & West Sumatra – Prima Solar Energi',
    localSeoDescription:
      'Certified rooftop solar PV and battery backup installations across Padang City and West Sumatra.'
  },
  'geo-palembang': {
    city: 'Palembang',
    province: 'South Sumatra',
    address: 'Official Branch of Prima Solar Energi Palembang City, South Sumatra',
    localSeoTitle: 'Solar Panel Installation Palembang & South Sumatra – Prima Solar Energi',
    localSeoDescription:
      'Rooftop solar bill reduction and plantation Off-Grid power solutions across Palembang and South Sumatra.'
  },
  'geo-balikpapan': {
    city: 'Balikpapan',
    province: 'East Kalimantan (IKN)',
    address: 'Official Branch of Prima Solar Energi Balikpapan City, East Kalimantan',
    localSeoTitle: 'Solar EPC Balikpapan, Samarinda & IKN East Kalimantan – Prima Solar Energi',
    localSeoDescription:
      'Off-Grid, Hybrid, and On-Grid Solar PV systems for mining operations, commercial hubs, and the IKN Nusantara corridor.'
  },
  'geo-manado': {
    city: 'Manado',
    province: 'North Sulawesi',
    address: 'Official Branch of Prima Solar Energi Manado City, North Sulawesi',
    localSeoTitle: 'Solar Panel Installation Manado & North Sulawesi – Prima Solar Energi',
    localSeoDescription:
      'Consultation, site survey, and rooftop solar installation for homes, commercial sites, and island resorts in Manado.'
  },
  'geo-makassar': {
    city: 'Makassar',
    province: 'South Sulawesi',
    address: 'Official Branch of Prima Solar Energi Makassar City, South Sulawesi',
    localSeoTitle: 'Rooftop Solar EPC Makassar & South Sulawesi – Prima Solar Energi',
    localSeoDescription:
      'Tier-1 solar panel deployments for KIMA industrial zones, warehouses, offices, and residences across Makassar.'
  },
  'geo-kendari': {
    city: 'Kendari',
    province: 'Southeast Sulawesi',
    address: 'Official Branch of Prima Solar Energi Kendari City, Southeast Sulawesi',
    localSeoTitle: 'Solar Panel Installation Kendari & Southeast Sulawesi – Prima Solar Energi',
    localSeoDescription:
      'Hybrid and standalone Off-Grid solar solutions for residences, offices, and industrial operations in Kendari.'
  },
  'geo-ambon': {
    city: 'Ambon',
    province: 'Maluku',
    address: 'Official Branch of Prima Solar Energi Ambon City, Maluku',
    localSeoTitle: 'Off-Grid & Hybrid Solar Installation Ambon Maluku – Prima Solar Energi',
    localSeoDescription:
      'Independent solar power generation for the Maluku archipelago and Ambon City backed by certified local technicians.'
  }
};

export function localizeService(item: SolarService, lang: AppLanguage): SolarService {
  if (lang === 'id') return item;
  const en = SERVICE_EN_MAP[item.id];
  if (!en) return item;
  return { ...item, ...en };
}

export function localizeProject(item: PortfolioProject, lang: AppLanguage): PortfolioProject {
  if (lang === 'id') return item;
  const en = PROJECT_EN_MAP[item.id];
  if (!en) return item;
  return {
    ...item,
    title: en.title,
    clientType: en.clientType as PortfolioProject['clientType'],
    city: en.city,
    panelBrand: en.panelBrand,
    inverterBrand: en.inverterBrand,
    summary: en.summary
  };
}

export function localizeActivity(item: ActivityItem, lang: AppLanguage): ActivityItem {
  if (lang === 'id') return item;
  const en = ACTIVITY_EN_MAP[item.id];
  if (!en) {
    return {
      ...item,
      category: (EXTRA_EN_STRINGS[item.category] || item.category) as ActivityItem['category']
    };
  }
  return {
    ...item,
    title: en.title,
    category: en.category as ActivityItem['category'],
    date: en.date,
    capacityKwp: en.capacityKwp,
    description: en.description,
    technicalHighlights: en.technicalHighlights
  };
}

export function localizeVideo(item: VideoItem, lang: AppLanguage): VideoItem {
  if (lang === 'id') return item;
  const en = VIDEO_EN_MAP[item.id];
  if (!en) {
    return {
      ...item,
      category: (EXTRA_EN_STRINGS[item.category] || item.category) as VideoItem['category']
    };
  }
  return {
    ...item,
    title: en.title,
    subtitle: en.subtitle,
    category: en.category as VideoItem['category'],
    description: en.description,
    keyTakeaways: en.keyTakeaways
  };
}

export function localizeBrochure(item: BrochureItem, lang: AppLanguage): BrochureItem {
  if (lang === 'id') return item;
  const en = BROCHURE_EN_MAP[item.id];
  if (!en) {
    return {
      ...item,
      type: (EXTRA_EN_STRINGS[item.type] || item.type) as BrochureItem['type']
    };
  }
  return {
    ...item,
    title: en.title,
    subtitle: en.subtitle,
    type: en.type as BrochureItem['type'],
    highlights: en.highlights,
    packageSpecs: en.packageSpecs.length > 0 ? en.packageSpecs : item.packageSpecs
  };
}

export function localizeArticle(item: ArticlePost, lang: AppLanguage): ArticlePost {
  if (lang === 'id') return item;
  const en = ARTICLE_EN_MAP[item.id];
  if (!en) {
    return {
      ...item,
      category: EXTRA_EN_STRINGS[item.category] || item.category
    };
  }
  return {
    ...item,
    ...en
  };
}

export function localizeFaq(item: FaqItem, lang: AppLanguage): FaqItem {
  if (lang === 'id') return item;
  const en = FAQ_EN_MAP[item.id];
  if (!en) {
    return {
      ...item,
      category: (EXTRA_EN_STRINGS[item.category] || item.category) as FaqItem['category']
    };
  }
  return {
    ...item,
    question: en.question,
    answer: en.answer,
    category: en.category as FaqItem['category']
  };
}

export function localizeGeoBranch(item: GeoBranch, lang: AppLanguage): GeoBranch {
  if (lang === 'id') return item;
  const en = BRANCH_EN_MAP[item.id];
  if (!en) return item;
  return { ...item, ...en };
}

export function localizeOperatingHours(hours: string, lang: AppLanguage): string {
  if (lang === 'id') return hours;
  if (hours.includes('Senin') || hours.includes('Sabtu')) {
    return hours
      .replace(/Senin\s*[–-]\s*Jumat/gi, 'Mon – Fri')
      .replace(/Sabtu/gi, 'Sat')
      .replace(/WIB/gi, 'WIB (GMT+7)');
  }
  return hours;
}

export function localizeCompanyAddress(address: string, lang: AppLanguage): string {
  if (lang === 'id') return address;
  return address
    .replace('Jln. Mangga Dua Raya, Jakarta Utara', 'Jl. Mangga Dua Raya, North Jakarta')
    .replace('Jakarta Utara', 'North Jakarta');
}
