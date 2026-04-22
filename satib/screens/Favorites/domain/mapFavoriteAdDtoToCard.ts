import type { FavoriteAdDto } from '@/api/ads/favoritesApi';
import { FAVORITES_DEFAULT_IMAGE_URI } from '@/constants/favorites';
import {
  mapListingCardDisplay,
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

function asFavoriteRecord(dto: FavoriteAdDto): Record<string, unknown> {
  // Localize unsafe cast to one guarded entrypoint for dynamic DTO fields.
  return dto as unknown as Record<string, unknown>;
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
    return unique(direct.map((code) => String(code).trim()));
  }
  const paidStatus = source.paidStatus;
  if (!Array.isArray(paidStatus)) return [];
  return unique(
    paidStatus
    .map((item) => {
      if (typeof item === 'string') return item.trim();
      if (typeof item === 'object' && item !== null) {
        const rec = toRecord(item);
        return readString(rec, ['code', 'serviceCode'], '');
      }
      return '';
    })
    .filter(Boolean),
  );
}

function collectMediaUrls(source: Record<string, unknown>, key: string): string[] {
  const raw = source[key];
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      if (typeof item === 'string') return item.trim();
      if (typeof item === 'object' && item !== null) {
        const rec = item as Record<string, unknown>;
        return readString(rec, ['url', 'uri', 'imageUrl', 'previewUrl'], '');
      }
      return '';
    })
    .filter(Boolean);
}

function unique(values: string[]): string[] {
  return Array.from(new Set(values.map((item) => item.trim()).filter(Boolean)));
}

export function mapFavoriteAdDtoToCard({ dto, fallbackTitle }: MapFavoriteAdDtoToCardParams): FavoriteCardVM {
  const dtoRecord = asFavoriteRecord(dto);
  const meta = toRecord(dtoRecord.meta);
  const normalizedSource = { ...dtoRecord, ...meta };
  const imageList = unique([
    ...collectMediaUrls(normalizedSource, 'images'),
    ...collectMediaUrls(normalizedSource, 'photos'),
    readString(normalizedSource, ['previewUrl'], ''),
  ]);
  const imageUri = imageList[0] || FAVORITES_DEFAULT_IMAGE_URI;
  const promotionCodes = parsePromotionCodes(normalizedSource);
  const promotionCodesLower = promotionCodes.map((code) => code.toLowerCase());
  const display = mapListingCardDisplay({
    id: String(dto.id),
    titleText: dto.title ? String(dto.title).trim() : '',
    images: imageList,
    addressInput: {
      addressRaw: readString(normalizedSource, ['addressRaw', 'location_line', 'locationTitle', 'location_name'], ''),
      address: readString(normalizedSource, ['address', 'location'], ''),
      locationLine: readString(normalizedSource, ['location_line', 'locationLine', 'locationTitle'], ''),
      city: readString(normalizedSource, ['city_name', 'city'], ''),
      region: readString(normalizedSource, ['district_name', 'district', 'region_name', 'region', 'category'], ''),
    },
    priceInput: {
      mode: parsePriceMode(normalizedSource),
      amount: typeof dto.price === 'number' ? dto.price : undefined,
      currency: readString(normalizedSource, ['currency', 'currencyCode'], '') || undefined,
      paidStatusCodes: promotionCodesLower,
    },
    promotionInput: {
      promotedNow: readString(normalizedSource, ['status'], '').toUpperCase() === 'ADVERTISED',
      paidStatusCodes: promotionCodesLower,
    },
    fallbackTitle,
  });
  const title = display.titleText;
  const addressText = display.addressText;
  const subtitle = addressText;
  const badge = readString(dtoRecord, ['badge', 'promotionBadgeText'], '') || undefined;
  return {
    id: String(dto.id),
    imageUri,
    images: imageList,
    priceText: display.price.text,
    priceKind: display.price.kind === 'missing' ? undefined : display.price.kind,
    title,
    subtitle,
    addressText,
    badge,
    promotionToneKey: display.promotion.toneKey,
    promotionCodes,
    locationSnapshot:
      Number.isFinite(Number((normalizedSource as Record<string, unknown>).latitude)) &&
      Number.isFinite(Number((normalizedSource as Record<string, unknown>).longitude))
        ? {
            latitude: Number((normalizedSource as Record<string, unknown>).latitude),
            longitude: Number((normalizedSource as Record<string, unknown>).longitude),
            addressLabel: addressText,
          }
        : undefined,
    isLiked: true,
  };
}
