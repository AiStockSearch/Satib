import type { PaymosItem } from '@/core/datastore/types';
import {
  buildListingAddressDisplay,
  buildListingPriceDisplay,
  buildListingPriceTone,
  buildListingPromotionTone,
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

function parsePriceMode(source: Record<string, unknown>): 'fixed' | 'free' | 'exchange' | 'negotiable' {
  const rawKind = readString(source, ['priceKind', 'priceType', 'dealType', 'offerType'], '').toLowerCase();
  if (rawKind.includes('free')) return 'free';
  if (rawKind.includes('exchange') || rawKind.includes('swap') || rawKind.includes('barter')) return 'exchange';
  if (rawKind.includes('negotiable') || rawKind.includes('оговор') || rawKind.includes('dogovor')) {
    return 'negotiable';
  }
  const isFree = readString(source, ['isFree', 'free'], '').toLowerCase();
  if (isFree === 'true' || isFree === '1') return 'free';
  const isExchange = readString(source, ['isExchange', 'exchange'], '').toLowerCase();
  if (isExchange === 'true' || isExchange === '1') return 'exchange';
  return 'fixed';
}

function parsePromotionCodes(source: Record<string, unknown>): string[] {
  const promotionCodes = source.promotionCodes;
  if (Array.isArray(promotionCodes)) {
    return promotionCodes.map((code) => String(code).trim()).filter(Boolean);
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

  const price =
    readNumber(meta, ['price', 'priceValue', 'amount']) ?? readNumber(record, ['price']);
  const currency =
    readString(meta, ['currency', 'currencyCode'], '').toLowerCase() === 'uzs'
      ? 'сум'
      : readString(meta, ['currency', 'currencyCode'], '');
  const imageUri = readString(meta, ['image', 'imageUri', 'thumbnail', 'photo'], '');
  const titleFromLabel = typeof record.label === 'string' ? record.label.trim() : '';
  const priceDisplay = buildListingPriceDisplay({
    mode: parsePriceMode({ ...record, ...meta }),
    amount: price ?? undefined,
    currency: currency || undefined,
    paidStatusCodes: parsePromotionCodes({ ...record, ...meta }).map((code) => code.toLowerCase()),
  });
  const addressDisplay = buildListingAddressDisplay({
    addressRaw: readString(meta, ['location', 'addressRaw'], '') || readString(record, ['location', 'addressRaw'], ''),
    address: readString(meta, ['address'], '') || readString(record, ['address'], ''),
    city: readString(meta, ['city'], '') || readString(record, ['city'], ''),
    region: readString(meta, ['region'], '') || readString(record, ['region'], ''),
  });
  const promotionCodes = parsePromotionCodes({ ...record, ...meta });
  const promotionDisplay = buildListingPromotionTone({
    promotedNow:
      readString({ ...record, ...meta }, ['status'], '').toUpperCase() === 'ADVERTISED' ||
      readString({ ...record, ...meta }, ['isPromotedNow'], '').toLowerCase() === 'true',
    paidStatusCodes: promotionCodes.map((code) => code.toLowerCase()),
  });
  const priceTone = buildListingPriceTone(priceDisplay);
  const badge = readString(meta, ['badge', 'promotionBadgeText'], '') || undefined;

  return {
    id: String(item.id),
    imageUri:
      imageUri ||
      readString(record, ['imageUri', 'image', 'photo', 'thumbnail', 'cover'], defaultImageUri),
    priceText: priceDisplay.text,
    priceKind: priceDisplay.kind === 'missing' ? undefined : priceDisplay.kind,
    title: titleFromLabel || readString(record, ['title', 'name'], fallbackTitle),
    subtitle: addressDisplay.text,
    badge: badge ?? (promotionDisplay.toneKey === 'active' || priceTone === 'highlight' ? 'Продвижение' : undefined),
    promotionCodes,
    isLiked,
  };
}

