import { SITE_COPY_FIELDS, SiteCopyFieldDef, SiteCopyPageId } from '../data/siteCopyCatalog';
import { SITE_COPY_EN_DEFAULTS } from '../data/siteCopyEnDefaults';
import { AppLanguage } from '../types/solar';

const DEFAULT_COPY_MAP: Record<string, string> = SITE_COPY_FIELDS.reduce(
  (acc, field) => {
    acc[field.key] = field.defaultValue;
    return acc;
  },
  {} as Record<string, string>
);

export function buildDefaultSiteCopy(): Record<string, string> {
  return { ...DEFAULT_COPY_MAP };
}

export function buildDefaultSiteCopyEn(): Record<string, string> {
  return { ...SITE_COPY_EN_DEFAULTS };
}

export function getCopyText(
  siteCopy: Record<string, string> | undefined,
  key: string,
  fallback?: string
): string {
  const saved = siteCopy?.[key];
  if (typeof saved === 'string' && saved.trim().length > 0) {
    return saved;
  }
  if (key in DEFAULT_COPY_MAP) {
    return DEFAULT_COPY_MAP[key];
  }
  return fallback ?? '';
}

export function getCopyEnText(
  siteCopyEn: Record<string, string> | undefined,
  key: string,
  fallback?: string
): string {
  const saved = siteCopyEn?.[key];
  if (typeof saved === 'string' && saved.trim().length > 0) {
    return saved;
  }
  if (key in SITE_COPY_EN_DEFAULTS) {
    return SITE_COPY_EN_DEFAULTS[key];
  }
  return fallback ?? DEFAULT_COPY_MAP[key] ?? '';
}

export function getLocalizedCopyText(
  siteCopy: Record<string, string> | undefined,
  siteCopyEn: Record<string, string> | undefined,
  lang: AppLanguage,
  key: string,
  fallbackId?: string,
  fallbackEn?: string
): string {
  if (lang === 'en') {
    const enVal = getCopyEnText(siteCopyEn, key, fallbackEn);
    if (enVal.trim().length > 0) return enVal;
  }
  return getCopyText(siteCopy, key, fallbackId);
}

export function searchSiteCopyFields(
  fields: SiteCopyFieldDef[],
  pageFilter: SiteCopyPageId | 'semua',
  query: string,
  currentSiteCopy?: Record<string, string>,
  currentSiteCopyEn?: Record<string, string>
): SiteCopyFieldDef[] {
  const q = query.trim().toLowerCase();
  return fields.filter((field) => {
    if (pageFilter !== 'semua' && field.page !== pageFilter) {
      return false;
    }
    if (!q) return true;
    const currentValue = (currentSiteCopy?.[field.key] ?? field.defaultValue).toLowerCase();
    const currentValueEn = (
      currentSiteCopyEn?.[field.key] ??
      SITE_COPY_EN_DEFAULTS[field.key] ??
      ''
    ).toLowerCase();
    return (
      field.label.toLowerCase().includes(q) ||
      field.section.toLowerCase().includes(q) ||
      field.key.toLowerCase().includes(q) ||
      currentValue.includes(q) ||
      currentValueEn.includes(q)
    );
  });
}

export interface SiteCopySectionGroup {
  section: string;
  fields: SiteCopyFieldDef[];
}

export function groupSiteCopyBySection(fields: SiteCopyFieldDef[]): SiteCopySectionGroup[] {
  const map = new Map<string, SiteCopyFieldDef[]>();
  for (const f of fields) {
    const existing = map.get(f.section);
    if (existing) {
      existing.push(f);
    } else {
      map.set(f.section, [f]);
    }
  }
  return Array.from(map.entries()).map(([section, sectionFields]) => ({
    section,
    fields: sectionFields
  }));
}

export function countModifiedCopyFields(
  siteCopy: Record<string, string> | undefined,
  pageFilter?: SiteCopyPageId
): number {
  if (!siteCopy) return 0;
  let count = 0;
  for (const field of SITE_COPY_FIELDS) {
    if (pageFilter && field.page !== pageFilter) continue;
    const val = siteCopy[field.key];
    if (typeof val === 'string' && val.trim() !== field.defaultValue.trim()) {
      count += 1;
    }
  }
  return count;
}

export function countModifiedCopyEnFields(
  siteCopyEn: Record<string, string> | undefined,
  pageFilter?: SiteCopyPageId
): number {
  if (!siteCopyEn) return 0;
  let count = 0;
  for (const field of SITE_COPY_FIELDS) {
    if (pageFilter && field.page !== pageFilter) continue;
    const val = siteCopyEn[field.key];
    const defEn = SITE_COPY_EN_DEFAULTS[field.key] ?? '';
    if (typeof val === 'string' && val.trim() !== defEn.trim()) {
      count += 1;
    }
  }
  return count;
}
