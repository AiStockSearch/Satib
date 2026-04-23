import type { MapPoint, MapPointDto } from './ads.types';

function pickString(input: Record<string, unknown>, ...keys: string[]): string | null {
  for (const key of keys) {
    const value = input[key];
    if (typeof value === 'string') {
      const trimmed = value.trim();
      if (trimmed) return trimmed;
    }
  }
  return null;
}

function pickNumber(input: Record<string, unknown>, ...keys: string[]): number | null {
  for (const key of keys) {
    const value = input[key];
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (typeof value === 'string' && value.trim().length > 0) {
      const parsed = Number(value);
      if (Number.isFinite(parsed)) return parsed;
    }
  }
  return null;
}

function parseFavoriteFlag(input: unknown): boolean {
  if (typeof input === 'boolean') return input;
  if (typeof input === 'number') return input === 1;
  if (typeof input === 'string') {
    const normalized = input.trim().toLowerCase();
    if (normalized === 'true' || normalized === '1') return true;
    if (normalized === 'false' || normalized === '0') return false;
  }
  return false;
}

export function normalizeMapPointResponse(input: unknown): MapPoint | null {
  if (!input || typeof input !== 'object') return null;
  const payload = input as Record<string, unknown>;
  const rawPoint =
    payload.data && typeof payload.data === 'object'
      ? (payload.data as Record<string, unknown>)
      : payload.item && typeof payload.item === 'object'
        ? (payload.item as Record<string, unknown>)
        : payload;
  const dto = rawPoint as MapPointDto;
  const source = dto as unknown as Record<string, unknown>;

  const listingId = pickString(source, 'listingId', 'id');
  if (!listingId) return null;

  const directPrice = pickNumber(source, 'price');
  const priceObject = source.price && typeof source.price === 'object' ? (source.price as Record<string, unknown>) : null;
  const displayPrice =
    priceObject?.display && typeof priceObject.display === 'object'
      ? pickNumber(priceObject.display as Record<string, unknown>, 'amount')
      : null;
  const amountPrice = priceObject ? pickNumber(priceObject, 'amount') : null;
  const price = displayPrice ?? amountPrice ?? directPrice;
  const nestedCurrency =
    priceObject?.display && typeof priceObject.display === 'object'
      ? pickString(priceObject.display as Record<string, unknown>, 'currency')
      : null;

  return {
    listingId,
    latitude: pickNumber(source, 'latitude', 'lat'),
    longitude: pickNumber(source, 'longitude', 'lng'),
    title: pickString(source, 'title'),
    price,
    currency: nestedCurrency ?? pickString(source, 'currency'),
    priceLabel: pickString(source, 'priceLabel'),
    categorySlug: pickString(source, 'categorySlug', 'category_slug'),
    subcategorySlug: pickString(source, 'subcategorySlug', 'subcategory_slug'),
    isFavorite: parseFavoriteFlag(source.isFavorite ?? source.is_favorite),
  };
}
