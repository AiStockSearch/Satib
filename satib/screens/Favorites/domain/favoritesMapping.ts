import type { PaymosItem } from '@/core/datastore/types';
import { formatListingPriceCompactText } from '@/utils/formatPrice';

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

function formatPrice(price: number | null, currency: string | null): string {
  if (price === null) return '';
  const resolvedCurrency = (currency ?? '').trim();
  return formatListingPriceCompactText(price, resolvedCurrency);
}

function parsePriceKind(source: Record<string, unknown>): FavoriteCardVM['priceKind'] {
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
  if (!Array.isArray(promotionCodes)) return [];
  return promotionCodes.map((code) => String(code).trim()).filter(Boolean);
}

function formatDisplayPrice(priceKind: FavoriteCardVM['priceKind'], value: string): string {
  if (priceKind === 'free') return 'Бесплатно';
  if (priceKind === 'exchange') return 'Обмен';
  if (priceKind === 'negotiable') return 'Договорная';
  return value;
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
  const priceKind = parsePriceKind({ ...record, ...meta });
  const rawPriceText = readString(meta, ['priceText'], '') || formatPrice(price, currency || null);
  const badge = readString(meta, ['badge', 'promotionBadgeText'], '') || undefined;
  const promotionCodes = parsePromotionCodes({ ...record, ...meta });

  return {
    id: String(item.id),
    imageUri:
      imageUri ||
      readString(record, ['imageUri', 'image', 'photo', 'thumbnail', 'cover'], defaultImageUri),
    priceText: formatDisplayPrice(priceKind, rawPriceText),
    priceKind,
    title: titleFromLabel || readString(record, ['title', 'name'], fallbackTitle),
    subtitle:
      readString(meta, ['location', 'city', 'district', 'region', 'address'], '') ||
      readString(record, ['subtitle', 'location', 'city', 'region', 'address'], ''),
    badge,
    promotionCodes,
    isLiked,
  };
}

