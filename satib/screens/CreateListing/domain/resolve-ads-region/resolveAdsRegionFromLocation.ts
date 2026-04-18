import type { AdsRegionDto } from '@/api/ads';

export type RegionResolveSource = 'by_code' | 'by_name' | 'not_found';

export type ResolveAdsRegionInput = {
  regionCode?: string | null;
  regionNameRu?: string | null;
};

export type ResolveAdsRegionResult = {
  region: AdsRegionDto | null;
  source: RegionResolveSource;
};

/**
 * Slug для query `region` в `GET /search/ads` (ключи совпадают с бэкендом / DTO регионов).
 * Используйте как единственный источник slug’ов для фильтров и поиска.
 */
export const ADS_SEARCH_REGION_SLUG_TO_DTO: Readonly<Record<string, AdsRegionDto>> = {
  tashkent: 'TASHKENT',
  tashkent_region: 'TASHKENT_REGION',
  samarkand: 'SAMARKAND',
  bukhara: 'BUKHARA',
  namangan: 'NAMANGAN',
  fergana: 'FERGANA',
  andijan: 'ANDIJAN',
  urgench: 'URGENCH',
  nukus: 'NUKUS',
  khorezm: 'KHOREZM',
  karakalpakstan: 'KARAKALPAKSTAN',
  jizzakh: 'JIZZAKH',
  syrdarya: 'SYRDARYA',
  surxondaryo: 'SURXONDARYO',
  qashqadaryo: 'QASHQADARYO',
  navoiy: 'NAVOIY',
};

const REGION_CODE_MAP: Record<string, AdsRegionDto> = ADS_SEARCH_REGION_SLUG_TO_DTO;

const REGION_NAME_ALIAS_MAP: Record<string, AdsRegionDto> = {
  tashkent: 'TASHKENT',
  toshkent: 'TASHKENT',
  'ташкент': 'TASHKENT',
  samarkand: 'SAMARKAND',
  samarqand: 'SAMARKAND',
  'самарканд': 'SAMARKAND',
  bukhara: 'BUKHARA',
  buxoro: 'BUKHARA',
  'бухара': 'BUKHARA',
  namangan: 'NAMANGAN',
  'наманган': 'NAMANGAN',
  fergana: 'FERGANA',
  fargona: 'FERGANA',
  "farg'ona": 'FERGANA',
  'фергана': 'FERGANA',
  andijan: 'ANDIJAN',
  andijon: 'ANDIJAN',
  'андижан': 'ANDIJAN',
  urgench: 'URGENCH',
  urganch: 'URGENCH',
  'ургенч': 'URGENCH',
  nukus: 'NUKUS',
  'нукус': 'NUKUS',
  khorezm: 'KHOREZM',
  xorazm: 'KHOREZM',
  'хорезм': 'KHOREZM',
  karakalpakstan: 'KARAKALPAKSTAN',
  qoraqalpogiston: 'KARAKALPAKSTAN',
  'каракалпакстан': 'KARAKALPAKSTAN',
  jizzakh: 'JIZZAKH',
  jizzax: 'JIZZAKH',
  'джизак': 'JIZZAKH',
  syrdarya: 'SYRDARYA',
  sirdaryo: 'SYRDARYA',
  'сырдарья': 'SYRDARYA',
  surxondaryo: 'SURXONDARYO',
  surkhandarya: 'SURXONDARYO',
  'сурхандарья': 'SURXONDARYO',
  qashqadaryo: 'QASHQADARYO',
  kashkadarya: 'QASHQADARYO',
  'кашкадарья': 'QASHQADARYO',
  navoiy: 'NAVOIY',
  navoi: 'NAVOIY',
  'навои': 'NAVOIY',
};

function normalizeRegionNameKey(value: string | null | undefined): string {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replaceAll('ё', 'е')
    .replaceAll(/[_-]+/g, ' ')
    .replaceAll(/\b(region|regioni|viloyati|viloyat|oblast|область|обл|город|city|shahri)\b/g, ' ')
    .replaceAll(/\s+/g, ' ')
    .trim();
}

function normalizeRegionCodeKey(value: string | null | undefined): string {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replaceAll('ё', 'е')
    .replaceAll(/\s+/g, '_');
}

/** Нормализация slug’а перед сопоставлением с `ADS_SEARCH_REGION_SLUG_TO_DTO`. */
export function normalizeAdsSearchRegionSlugKey(value: string | null | undefined): string {
  return normalizeRegionCodeKey(value);
}

export function resolveAdsRegionFromLocation(input: ResolveAdsRegionInput): ResolveAdsRegionResult {
  const codeKey = normalizeRegionCodeKey(input.regionCode);
  if (codeKey) {
    const byCode = REGION_CODE_MAP[codeKey];
    if (byCode) {
      return { region: byCode, source: 'by_code' };
    }
  }

  const nameKey = normalizeRegionNameKey(input.regionNameRu);
  if (nameKey) {
    const byName = REGION_NAME_ALIAS_MAP[nameKey];
    if (byName) {
      return { region: byName, source: 'by_name' };
    }
  }

  return { region: null, source: 'not_found' };
}
