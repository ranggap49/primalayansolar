import { SEO_KEYWORD_AUDIT_CATEGORIES } from '../data/seoKeywordAuditReport';
import { CustomerLead } from '../types/solar';

export interface WordingSeoGeoAnalysis {
  charCount: number;
  wordCount: number;
  lengthStatus: 'pendek' | 'optimal' | 'panjang';
  matchedKeywords: string[];
  geoSignals: string[];
  dataSignals: string[];
  seoScore: number;
  geoScore: number;
  overallScore: number;
  level: 'Perlu Optimasi' | 'Cukup Baik' | 'Optimal SEO & GEO';
  suggestedKeywords: string[];
}

export interface ArticleSeoCheckItem {
  id: string;
  label: string;
  passed: boolean;
  detail: string;
}

export interface ArticleSeoGeoAnalysis {
  overallScore: number;
  seoScore: number;
  geoScore: number;
  level: 'Perlu Optimasi' | 'Cukup Baik' | 'Optimal SEO & GEO';
  wordCount: number;
  readTimeMinutes: number;
  metaTitleLength: number;
  metaDescLength: number;
  matchedKeywords: string[];
  checks: ArticleSeoCheckItem[];
}

const ALL_STRATEGY_KEYWORDS: string[] = Array.from(
  SEO_KEYWORD_AUDIT_CATEGORIES.flatMap((cat) =>
    cat.entries.map((entry) => entry.keyword.trim())
  ).reduce((map, kw) => {
    const key = kw.toLowerCase();
    if (!map.has(key)) map.set(key, kw);
    return map;
  }, new Map<string, string>()).values()
).sort((a, b) => b.length - a.length);

const HIGH_PRIORITY_SUGGESTIONS = [
  'PLTS',
  'Vendor PLTS Indonesia',
  'EPC PLTS resmi',
  'PLTS untuk industri',
  'PLTS atap pabrik',
  'Panel Surya',
  'Jasa Instalasi PLTS',
  'ROI investasi PLTS',
  'ESG energy solutions',
  'Bebas mati lampu',
  'After sales PLTS',
  'Renewable energy untuk manufaktur',
  'PLTS rumah',
  'Konsultasi PLTS'
];

const GEO_LOCATION_TERMS = [
  'indonesia',
  'jakarta',
  'jawa barat',
  'bekasi',
  'cikarang',
  'karawang',
  'bandung',
  'surabaya',
  'semarang',
  'bali',
  'medan',
  'makassar',
  'balikpapan',
  'palembang',
  'manado',
  'padang',
  'kendari',
  'ambon',
  'nusantara',
  '14 cabang',
  '263'
];

const DATA_SIGNAL_PATTERNS: { label: string; regex: RegExp }[] = [
  { label: 'Kapasitas (kWp/MWp)', regex: /\b\d+([.,]\d+)?\s*(kwp|mwp|wp)\b/i },
  { label: 'Energi (kWh)', regex: /\b\d+([.,]\d+)?\s*kwh\b/i },
  { label: 'ROI / Persentase (%)', regex: /(\b\d+([.,]\d+)?\s*%|\broi\b)/i },
  { label: 'Nominal Rupiah (Rp)', regex: /\brp\.?\s*\d+/i },
  { label: 'Emisi Karbon (CO2/ESG)', regex: /\b(co2|co₂|esg|net zero|dekarbonisasi)\b/i },
  { label: 'Bukti Kredibilitas (ISO/2008/25 Thn)', regex: /\b(iso\s*9001|2008|25\s*tahun|263|tier[\s-]?1|slo|nidi)\b/i }
];

export function stripHtmlTags(html: string): string {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function slugifyText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function analyzeWordingSeoGeo(
  rawText: string,
  options?: { minChars?: number; maxChars?: number }
): WordingSeoGeoAnalysis {
  const cleanText = stripHtmlTags(rawText || '');
  const lower = cleanText.toLowerCase();
  const charCount = cleanText.length;
  const words = cleanText ? cleanText.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;

  const minChars = options?.minChars ?? 30;
  const maxChars = options?.maxChars ?? 320;

  let lengthStatus: 'pendek' | 'optimal' | 'panjang' = 'optimal';
  if (charCount < minChars) {
    lengthStatus = 'pendek';
  } else if (charCount > maxChars) {
    lengthStatus = 'panjang';
  }

  const matchedKeywords: string[] = [];
  for (const kw of ALL_STRATEGY_KEYWORDS) {
    const normalizedKw = kw.replace(/\?$/, '').toLowerCase();
    if (normalizedKw.length >= 4 && lower.includes(normalizedKw)) {
      matchedKeywords.push(kw);
    }
  }

  const geoSignals = GEO_LOCATION_TERMS.filter((term) => lower.includes(term));
  const dataSignals = DATA_SIGNAL_PATTERNS.filter((p) => p.regex.test(cleanText)).map(
    (p) => p.label
  );

  // SEO Score (0-100): keyword presence + length balance
  let seoScore = 0;
  if (charCount > 0) {
    seoScore += lengthStatus === 'optimal' ? 35 : lengthStatus === 'panjang' ? 25 : 15;
    seoScore += Math.min(45, matchedKeywords.length * 15);
    seoScore += wordCount >= 6 ? 20 : Math.min(20, wordCount * 3);
  }
  seoScore = Math.min(100, seoScore);

  // GEO Score (0-100): location signals + factual/numeric signals + topical authority
  let geoScore = 0;
  if (charCount > 0) {
    geoScore += Math.min(35, geoSignals.length * 20);
    geoScore += Math.min(45, dataSignals.length * 20);
    geoScore += matchedKeywords.length >= 1 ? 20 : 0;
  }
  geoScore = Math.min(100, geoScore);

  const overallScore = Math.round(seoScore * 0.55 + geoScore * 0.45);
  const level: WordingSeoGeoAnalysis['level'] =
    overallScore >= 75
      ? 'Optimal SEO & GEO'
      : overallScore >= 45
      ? 'Cukup Baik'
      : 'Perlu Optimasi';

  const matchedLower = new Set(matchedKeywords.map((k) => k.toLowerCase()));
  const suggestedKeywords = HIGH_PRIORITY_SUGGESTIONS.filter(
    (s) => !matchedLower.has(s.toLowerCase()) && !lower.includes(s.toLowerCase())
  ).slice(0, 6);

  return {
    charCount,
    wordCount,
    lengthStatus,
    matchedKeywords: matchedKeywords.slice(0, 12),
    geoSignals,
    dataSignals,
    seoScore,
    geoScore,
    overallScore,
    level,
    suggestedKeywords
  };
}

export function analyzeArticleSeoGeo(params: {
  title: string;
  slug: string;
  focusKeyword: string;
  metaTitle: string;
  metaDescription: string;
  htmlContent: string;
  featuredImage?: string;
  tags?: string[];
}): ArticleSeoGeoAnalysis {
  const plainText = stripHtmlTags(params.htmlContent || '');
  const words = plainText ? plainText.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const readTimeMinutes = Math.max(1, Math.ceil(wordCount / 180));

  const focus = (params.focusKeyword || '').trim().toLowerCase();
  const titleLower = (params.title || '').toLowerCase();
  const slugLower = (params.slug || '').toLowerCase();
  const metaTitle = (params.metaTitle || params.title || '').trim();
  const metaDesc = (params.metaDescription || '').trim();
  const contentLower = plainText.toLowerCase();

  const hasFocusInTitle = Boolean(focus && titleLower.includes(focus));
  const hasFocusInSlug = Boolean(
    focus && slugLower.includes(slugifyText(focus))
  );
  const hasFocusInContent = Boolean(focus && contentLower.includes(focus));
  const hasHeading = /<h[23]\b/i.test(params.htmlContent || '');
  const hasInlineImageOrFeatured = Boolean(
    params.featuredImage?.trim() || /<img\b/i.test(params.htmlContent || '')
  );
  const hasGoodMetaTitle = metaTitle.length >= 35 && metaTitle.length <= 68;
  const hasGoodMetaDesc = metaDesc.length >= 100 && metaDesc.length <= 168;
  const hasTags = Boolean(params.tags && params.tags.length >= 2);

  const wordingCheck = analyzeWordingSeoGeo(`${params.title} ${metaDesc} ${plainText}`, {
    minChars: 150,
    maxChars: 15000
  });
  const hasGeoData = wordingCheck.dataSignals.length >= 1 && wordingCheck.geoSignals.length >= 1;
  const hasEnoughWords = wordCount >= 80;

  const checks: ArticleSeoCheckItem[] = [
    {
      id: 'focus-title',
      label: 'Focus Keyword pada Judul Artikel',
      passed: hasFocusInTitle,
      detail: focus
        ? hasFocusInTitle
          ? `Keyword "${params.focusKeyword}" ditemukan di judul.`
          : `Masukkan "${params.focusKeyword}" ke dalam judul artikel.`
        : 'Tentukan Focus Keyword utama artikel terlebih dahulu.'
    },
    {
      id: 'focus-slug',
      label: 'Focus Keyword pada URL Slug',
      passed: hasFocusInSlug,
      detail: hasFocusInSlug
        ? `Slug "/${params.slug}" ramah mesin pencari.`
        : 'Sertakan focus keyword di dalam slug URL.'
    },
    {
      id: 'focus-content',
      label: 'Focus Keyword di Isi Konten',
      passed: hasFocusInContent,
      detail: hasFocusInContent
        ? 'Focus keyword muncul secara natural di isi artikel.'
        : 'Sebutkan focus keyword di paragraf pembuka artikel.'
    },
    {
      id: 'meta-title',
      label: 'Panjang Meta Title Optimal (35–68 karakter)',
      passed: hasGoodMetaTitle,
      detail: `Saat ini ${metaTitle.length} karakter.`
    },
    {
      id: 'meta-desc',
      label: 'Meta Description Optimal (100–168 karakter)',
      passed: hasGoodMetaDesc,
      detail: `Saat ini ${metaDesc.length} karakter.`
    },
    {
      id: 'media',
      label: 'Featured Image / Gambar Dalam Artikel',
      passed: hasInlineImageOrFeatured,
      detail: hasInlineImageOrFeatured
        ? 'Visual pendukung artikel sudah terpasang.'
        : 'Tambahkan Featured Image atau sisipkan gambar ke dalam artikel.'
    },
    {
      id: 'structure',
      label: 'Struktur Sub-Judul (H2/H3) & Tag Minimal 2',
      passed: hasHeading || hasTags,
      detail: `${hasHeading ? 'Sub-judul H2/H3 terdeteksi' : 'Tambahkan H2/H3 di editor'} · ${params.tags?.length || 0} tag terpasang.`
    },
    {
      id: 'geo-data',
      label: 'Sinyal GEO & Data Factual (kWp / ROI / Kota)',
      passed: hasGeoData,
      detail: hasGeoData
        ? `Siap dikutip AI Search (${wordingCheck.dataSignals.length} data + ${wordingCheck.geoSignals.length} lokasi).`
        : 'Tambahkan angka riil (kWp, ROI, %) dan lokasi Indonesia untuk skor GEO maksimal.'
    },
    {
      id: 'word-count',
      label: 'Kedalaman Artikel (Minimal 80 Kata)',
      passed: hasEnoughWords,
      detail: `Total ${wordCount} kata (~${readTimeMinutes} menit baca).`
    }
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  const seoScore = Math.round((passedCount / checks.length) * 100);
  const geoScore = wordingCheck.geoScore;
  const overallScore = Math.round(seoScore * 0.65 + geoScore * 0.35);

  const level: ArticleSeoGeoAnalysis['level'] =
    overallScore >= 75
      ? 'Optimal SEO & GEO'
      : overallScore >= 45
      ? 'Cukup Baik'
      : 'Perlu Optimasi';

  return {
    overallScore,
    seoScore,
    geoScore,
    level,
    wordCount,
    readTimeMinutes,
    metaTitleLength: metaTitle.length,
    metaDescLength: metaDesc.length,
    matchedKeywords: wordingCheck.matchedKeywords,
    checks
  };
}

/**
 * Sanitizes WYSIWYG HTML content safely without external DOM dependencies so it works
 * identically in both browser and Node unit test environments.
 */
export function sanitizeArticleHtml(dirtyHtml: string): string {
  if (!dirtyHtml) return '';
  let clean = dirtyHtml;

  // Strip dangerous container elements completely
  clean = clean.replace(/<(script|style|iframe|object|embed|form|meta|link)\b[\s\S]*?<\/\1>/gi, '');
  clean = clean.replace(/<(script|style|iframe|object|embed|form|meta|link)\b[^>]*\/?>/gi, '');

  // Remove inline event handlers (onclick, onerror, onload, etc.)
  clean = clean.replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');

  // Neutralize javascript: and vbscript: URLs in href/src
  clean = clean.replace(/(href|src)\s*=\s*(["'])\s*(?:javascript|vbscript):[^"']*\2/gi, '$1="#"');
  clean = clean.replace(/(href|src)\s*=\s*(?:javascript|vbscript):[^\s>]+/gi, '$1="#"');

  // Allow safe data:image/* in img src, strip non-image data: URIs
  clean = clean.replace(/src\s*=\s*(["'])\s*data:(?!image\/(?:png|jpeg|jpg|webp|gif|svg\+xml);base64,)[^"']*\1/gi, 'src=""');

  return clean.trim();
}

export function normalizeIndonesianPhoneForWa(phone: string): string {
  const digits = (phone || '').replace(/\D+/g, '');
  if (!digits) return '6289684268209';
  if (digits.startsWith('62')) return digits;
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  return `62${digits}`;
}

export function buildWhatsAppFollowUpUrl(
  lead: CustomerLead,
  customMessage?: string
): string {
  const waNumber = normalizeIndonesianPhoneForWa(lead.phone);
  const defaultMsg = `Halo ${lead.fullName}, kami dari Tim Engineering Prima Solar Energi (PT. Primalayan Citra Mandiri) ingin menindaklanjuti permintaan konsultasi PLTS ${lead.systemType.toUpperCase()} (${lead.recommendedKwp} kWp) untuk ${lead.companyOrHome} di ${lead.city}. Apakah ada waktu yang nyaman untuk diskusi atau penjadwalan survei gratis?`;
  const message = customMessage?.trim() || defaultMsg;
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}

function escapeCsvCell(value: string | number | undefined): string {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportLeadsToCsv(leads: CustomerLead[]): string {
  const headers = [
    'ID',
    'Tanggal Masuk',
    'Sumber Form',
    'Nama Lengkap',
    'Perusahaan / Hunian',
    'Telepon / WA',
    'Email',
    'Kota',
    'Tagihan/Bln (Rp)',
    'Rekomendasi (kWp)',
    'Tipe Sistem',
    'Estimasi Investasi (Rp)',
    'Status',
    'Jumlah Follow-Up',
    'Follow-Up Berikutnya',
    'Catatan'
  ];

  const rows = leads.map((lead) => [
    lead.id,
    lead.createdAt,
    lead.source || 'Form Website',
    lead.fullName,
    lead.companyOrHome,
    lead.phone,
    lead.email,
    lead.city,
    lead.monthlyBillIdr,
    lead.recommendedKwp,
    lead.systemType.toUpperCase(),
    lead.estimatedInvestmentIdr,
    lead.status,
    lead.followUpLogs?.length || 0,
    lead.nextFollowUpDate || '-',
    lead.notes
  ]);

  return [headers, ...rows]
    .map((row) => row.map((cell) => escapeCsvCell(cell)).join(','))
    .join('\n');
}
