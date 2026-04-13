import type { FavoriteAdDto } from '@/api/ads/favoritesApi';
import { FAVORITES_DEFAULT_IMAGE_URI } from '@/constants/favorites';
import { formatListingPriceCompactText } from '@/utils/formatPrice';

import type { FavoriteCardVM } from '../Favorites.types';

export type MapFavoriteAdDtoToCardParams = {
  dto: FavoriteAdDto;
  fallbackTitle: string;
};

function readString(source: Record<string, unknown>, keys: string[], fallback = ''): string {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return fallback;
}

function toRecord(value: unknown): Record<string, unknown> {
  if (typeof value === 'object' && value !== null) return value as Record<string, unknown>;
  return {};
}

function readBoolean(source: Record<string, unknown>, keys: string[]): boolean {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'boolean') return value;
    if (typeof value === 'number') return value === 1;
    if (typeof value === 'string') {
      const normalized = value.trim().toLowerCase();
      if (normalized === 'true' || normalized === '1') return true;
    }
  }
  return false;
}

function parsePriceKind(source: Record<string, unknown>): FavoriteCardVM['priceKind'] {
  const rawKind = readString(source, ['priceKind', 'priceType', 'dealType', 'offerType'], '').toLowerCase();
  if (rawKind.includes('free')) return 'free';
  if (rawKind.includes('exchange') || rawKind.includes('swap') || rawKind.includes('barter')) return 'exchange';
  if (rawKind.includes('negotiable') || rawKind.includes('оговор') || rawKind.includes('dogovor')) {
    return 'negotiable';
  }
  if (readBoolean(source, ['isFree', 'free'])) return 'free';
  if (readBoolean(source, ['isExchange', 'exchange'])) return 'exchange';
  return 'fixed';
}

function parsePromotionCodes(source: Record<string, unknown>): string[] {
  const direct = source.promotionCodes;
  if (Array.isArray(direct)) {
    return direct.map((code) => String(code).trim()).filter(Boolean);
  }
  const paidStatus = source.paidStatus;
  if (!Array.isArray(paidStatus)) return [];
  return paidStatus
    .map((item) => {
      if (typeof item === 'string') return item.trim();
      if (typeof item === 'object' && item !== null) {
        const rec = item as Record<string, unknown>;
        return readString(rec, ['code', 'serviceCode'], '');
      }
      return '';
    })
    .filter(Boolean);
}

function formatCityDistrict(source: Record<string, unknown>): string {
  const city = readString(source, ['city_name', 'city'], '');
  const district = readString(source, ['district_name', 'district'], '');
  const region = readString(source, ['region_name', 'region'], '');
  if (city && district) return `${city}, ${district}`;
  if (region && city && region.toLowerCase() !== city.toLowerCase()) return `${region}, ${city}`;
  if (city) return city;
  if (district) return district;
  return '';
}

function resolveSubtitle(source: Record<string, unknown>): string {
  return (
    readString(source, ['address', 'addressRaw', 'location_line', 'locationTitle', 'location_name', 'location'], '') ||
    formatCityDistrict(source) ||
    readString(source, ['region_name', 'region', 'category'], '')
  );
}

function getPriceText(price: FavoriteAdDto['price'], priceKind: FavoriteCardVM['priceKind']): string {
  if (priceKind === 'free') return 'Бесплатно';
  if (priceKind === 'exchange') return 'Обмен';
  if (priceKind === 'negotiable') return 'Договорная';
  if (typeof price === 'number' && Number.isFinite(price)) {
    return formatListingPriceCompactText(price, '');
  }
  return '';
}

export function mapFavoriteAdDtoToCard({ dto, fallbackTitle }: MapFavoriteAdDtoToCardParams): FavoriteCardVM {
  const dtoRecord = dto as Record<string, unknown>;
  const meta = toRecord(dtoRecord.meta);
  const firstPhoto =
    Array.isArray(dto.photos) && dto.photos.length > 0
      ? String((dto.photos[0] as { url?: string | null })?.url ?? '')
      : '';
  const imageUri = (dto.previewUrl && String(dto.previewUrl)) || firstPhoto || FAVORITES_DEFAULT_IMAGE_URI;
  const priceKind = parsePriceKind({ ...dtoRecord, ...meta });
  const priceText = getPriceText(dto.price, priceKind);
  const title = (dto.title && String(dto.title).trim()) || fallbackTitle;
  const subtitle = resolveSubtitle(dtoRecord) || resolveSubtitle(meta);
  const badge = readString(dtoRecord, ['badge', 'promotionBadgeText'], '') || undefined;
  const promotionCodes = parsePromotionCodes({ ...dtoRecord, ...meta });
  return {
    id: String(dto.id),
    imageUri,
    priceText,
    priceKind,
    title,
    subtitle,
    badge,
    promotionCodes,
    isLiked: true,
  };
}
