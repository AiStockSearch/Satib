import type { PaymosItem } from '@/core/datastore/types';
import {
  buildListingPriceTone,
  mapListingCardDisplay,
} from '@/domain/listingDisplay';

import type { FavoriteCardVM } from '../Favorites.types';

function readString(source: Record<string, unknown>, keys: string[], fallback = ''): string {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return fallback;
}

function readNumber(source: Record<string, unknown>, keys: string[]): number | null {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (typeof value === 'string') {
      const parsed = Number(value.replace(',', '.'));
      if (Number.isFinite(parsed)) return parsed;
    }
  }
  return null;
}

function toRecord(value: unknown): Record<string, unknown> {
  if (typeof value === 'object' && value !== null) return value as Record<string, unknown>;
  return {};
}

function parseBooleanLike(value: unknown): boolean | null {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') {
    if (value === 1) return true;
    if (value === 0) return false;
    return null;
  }
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (!normalized) return null;
    if (normalized === 'true' || normalized === '1') return true;
    if (normalized === 'false' || normalized === '0') return false;
  }
  return null;
}

function readBooleanLike(source: Record<string, unknown>, keys: string[]): boolean | null {
  for (const key of keys) {
    const parsed = parseBooleanLike(source[key]);
    if (parsed !== null) return parsed;
  }
  return null;
}

function parsePriceMode(source: Record<string, unknown>): 'fixed' | 'free' | 'exchange' | 'negotiable' {
  const rawKind = readString(source, ['priceKind', 'priceType', 'dealType', 'offerType'], '').toLowerCase();
  if (rawKind.includes('free')) return 'free';
  if (rawKind.includes('exchange') || rawKind.includes('swap') || rawKind.includes('barter')) return 'exchange';
  if (rawKind.includes('negotiable') || rawKind.includes('оговор') || rawKind.includes('dogovor')) {
    return 'negotiable';
  }
  if (readBooleanLike(source, ['isFree', 'free'])) return 'free';
  if (readBooleanLike(source, ['isExchange', 'exchange'])) return 'exchange';
  return 'fixed';
}

function uniqueCaseInsensitive(values: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const rawValue of values) {
    const value = rawValue.trim();
    if (!value) continue;
    const normalized = value.toLowerCase();
    if (seen.has(normalized)) continue;
    seen.add(normalized);
    result.push(value);
  }

  return result;
}

function parsePromotionCodes(source: Record<string, unknown>): string[] {
  const promotionCodes = source.promotionCodes;
  if (Array.isArray(promotionCodes)) {
    return uniqueCaseInsensitive(promotionCodes.map((code) => String(code).trim()));
  }
  const paidStatus = source.paidStatus;
  if (!Array.isArray(paidStatus)) return [];
  return uniqueCaseInsensitive(
    paidStatus
      .map((item) => {
        if (typeof item === 'string') return item.trim();
        if (typeof item === 'object' && item !== null) {
          const rec = item as Record<string, unknown>;
          return readString(rec, ['code', 'serviceCode'], '');
        }
        return '';
      })
      .filter(Boolean)
  );
}

export type MapPaymosToFavoriteParams = {
  item: PaymosItem;
  isLiked: boolean;
  defaultImageUri: string;
  fallbackTitle: string;
};

export function mapPaymosToFavorite({
  item,
  isLiked,
  defaultImageUri,
  fallbackTitle,
}: MapPaymosToFavoriteParams): FavoriteCardVM {
  const record = item as Record<string, unknown>;
  const meta = toRecord(record.meta);
  const normalizedSource = { ...record, ...meta };

  const price =
    readNumber(meta, ['price', 'priceValue', 'amount']) ??
    readNumber(record, ['price', 'priceValue', 'amount']);
  const currency =
    readString(meta, ['currency', 'currencyCode'], '').toLowerCase() === 'uzs'
      ? 'сум'
      : readString(meta, ['currency', 'currencyCode'], '');
  const imageUri = readString(meta, ['image', 'imageUri', 'thumbnail', 'photo'], '');
  const titleFromLabel = typeof record.label === 'string' ? record.label.trim() : '';
  const promotionCodes = parsePromotionCodes(normalizedSource);
  const promotionCodesLower = promotionCodes.map((code) => code.toLowerCase());
  const display = mapListingCardDisplay({
    id: String(item.id),
    titleText: titleFromLabel || readString(record, ['title', 'name'], ''),
    addressInput: {
      addressRaw: readString(meta, ['location', 'addressRaw'], '') || readString(record, ['location', 'addressRaw'], ''),
      address: readString(meta, ['address'], '') || readString(record, ['address'], ''),
      locationLine:
        readString(meta, ['locationLine', 'location_line', 'locationTitle'], '') ||
        readString(record, ['locationLine', 'location_line', 'locationTitle'], ''),
      city: readString(meta, ['city'], '') || readString(record, ['city'], ''),
      region: readString(meta, ['region'], '') || readString(record, ['region'], ''),
    },
    priceInput: {
      mode: parsePriceMode(normalizedSource),
      amount: price ?? undefined,
      currency: currency || undefined,
      paidStatusCodes: promotionCodesLower,
    },
    promotionInput: {
      promotedNow:
        readString(normalizedSource, ['status'], '').toUpperCase() === 'ADVERTISED' ||
        readBooleanLike(normalizedSource, ['isPromotedNow']) === true,
      paidStatusCodes: promotionCodesLower,
    },
    fallbackTitle,
  });
  const priceTone = buildListingPriceTone(display.price);
  const badge = readString(meta, ['badge', 'promotionBadgeText'], '') || undefined;

  return {
    id: String(item.id),
    imageUri:
      imageUri ||
      readString(record, ['imageUri', 'image', 'photo', 'thumbnail', 'cover'], defaultImageUri),
    priceText: display.price.text,
    priceKind: display.price.kind === 'missing' ? undefined : display.price.kind,
    title: display.titleText,
    subtitle: display.addressText,
    addressText: display.addressText,
    badge: badge ?? (display.promotion.toneKey === 'active' || priceTone === 'highlight' ? 'Продвижение' : undefined),
    promotionToneKey: display.promotion.toneKey,
    promotionCodes,
    isLiked,
  };
}

