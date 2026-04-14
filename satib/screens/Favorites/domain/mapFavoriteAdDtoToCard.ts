import type { FavoriteAdDto } from '@/api/ads/favoritesApi';
import { FAVORITES_DEFAULT_IMAGE_URI } from '@/constants/favorites';
import {
  buildListingAddressDisplay,
  buildListingPriceDisplay,
  buildListingPriceTone,
  buildListingPromotionTone,
} from '@/domain/listingDisplay';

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

function parsePriceMode(source: Record<string, unknown>): 'fixed' | 'free' | 'exchange' | 'negotiable' {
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

export function mapFavoriteAdDtoToCard({ dto, fallbackTitle }: MapFavoriteAdDtoToCardParams): FavoriteCardVM {
  const dtoRecord = dto as Record<string, unknown>;
  const meta = toRecord(dtoRecord.meta);
  const firstPhoto =
    Array.isArray(dto.photos) && dto.photos.length > 0
      ? String((dto.photos[0] as { url?: string | null })?.url ?? '')
      : '';
  const imageUri = (dto.previewUrl && String(dto.previewUrl)) || firstPhoto || FAVORITES_DEFAULT_IMAGE_URI;
  const promotionCodes = parsePromotionCodes({ ...dtoRecord, ...meta });
  const priceDisplay = buildListingPriceDisplay({
    mode: parsePriceMode({ ...dtoRecord, ...meta }),
    amount: typeof dto.price === 'number' ? dto.price : undefined,
    currency: readString({ ...dtoRecord, ...meta }, ['currency', 'currencyCode'], '') || undefined,
    paidStatusCodes: promotionCodes.map((code) => code.toLowerCase()),
  });
  const priceTone = buildListingPriceTone(priceDisplay);
  const addressDisplay = buildListingAddressDisplay({
    addressRaw: readString({ ...dtoRecord, ...meta }, ['addressRaw', 'location_line', 'locationTitle', 'location_name'], ''),
    address: readString({ ...dtoRecord, ...meta }, ['address', 'location'], ''),
    city: readString({ ...dtoRecord, ...meta }, ['city_name', 'city'], ''),
    region: readString({ ...dtoRecord, ...meta }, ['district_name', 'district', 'region_name', 'region', 'category'], ''),
  });
  const promotionDisplay = buildListingPromotionTone({
    promotedNow: readString({ ...dtoRecord, ...meta }, ['status'], '').toUpperCase() === 'ADVERTISED',
    paidStatusCodes: promotionCodes.map((code) => code.toLowerCase()),
  });
  const title = (dto.title && String(dto.title).trim()) || fallbackTitle;
  const subtitle = addressDisplay.text;
  const badge = readString(dtoRecord, ['badge', 'promotionBadgeText'], '') || undefined;
  return {
    id: String(dto.id),
    imageUri,
    priceText: priceDisplay.text,
    priceKind: priceDisplay.kind === 'missing' ? undefined : priceDisplay.kind,
    title,
    subtitle,
    badge: badge ?? (promotionDisplay.toneKey === 'active' || priceTone === 'highlight' ? 'Продвижение' : undefined),
    promotionCodes,
    isLiked: true,
  };
}
