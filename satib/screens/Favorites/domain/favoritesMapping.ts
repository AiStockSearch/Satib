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

  return {
    id: String(item.id),
    imageUri:
      imageUri ||
      readString(record, ['imageUri', 'image', 'photo', 'thumbnail', 'cover'], defaultImageUri),
    priceText: readString(meta, ['priceText'], '') || formatPrice(price, currency || null),
    title: titleFromLabel || readString(record, ['title', 'name'], fallbackTitle),
    subtitle:
      readString(meta, ['location', 'city', 'district'], '') ||
      readString(record, ['subtitle', 'location', 'city'], ''),
    isLiked,
  };
}

