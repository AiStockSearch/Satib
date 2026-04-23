import type { MapMarker, MapMarkerDto } from './ads.types';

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

function normalizeMapMarkerDto(raw: unknown): MapMarker | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const dto = raw as Record<string, unknown> as MapMarkerDto;
  const source = dto as unknown as Record<string, unknown>;

  const listingId = pickString(source, 'listingId', 'id');
  const latitude = pickNumber(source, 'latitude', 'lat');
  const longitude = pickNumber(source, 'longitude', 'lng');
  if (!listingId || latitude == null || longitude == null) return null;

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
  const categoryObject =
    source.category && typeof source.category === 'object' ? (source.category as Record<string, unknown>) : null;
  const inferredCategorySlug = (() => {
    const rawName = pickString(categoryObject ?? {}, 'name');
    if (!rawName) return null;
    const normalized = rawName.toLowerCase();
    return normalized.includes('недвиж') ? 'realty' : null;
  })();

  return {
    listingId,
    latitude,
    longitude,
    price,
    currency: nestedCurrency ?? pickString(source, 'currency'),
    priceLabel: pickString(source, 'priceLabel'),
    categorySlug: pickString(source, 'categorySlug', 'category_slug') ?? inferredCategorySlug,
    subcategorySlug: pickString(source, 'subcategorySlug', 'subcategory_slug'),
    isFavorite: parseFavoriteFlag(source.isFavorite ?? source.is_favorite),
    title: pickString(source, 'title'),
  };
}

export function normalizeMapMarkersResponse(input: unknown): MapMarker[] {
  if (Array.isArray(input)) {
    return input.map(normalizeMapMarkerDto).filter((item): item is MapMarker => item != null);
  }
  if (!input || typeof input !== 'object') return [];
  const payload = input as Record<string, unknown>;
  const list = Array.isArray(payload.data) ? payload.data : Array.isArray(payload.items) ? payload.items : [];
  return list.map(normalizeMapMarkerDto).filter((item): item is MapMarker => item != null);
}

export { normalizeMapMarkerDto };
