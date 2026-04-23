import type { AdListItemDto, AdLocationSnapshotDto, AdPhotoDto, AdPaidStatusDto } from './ads.types';

function pickStr(x: Record<string, unknown>, ...keys: string[]): string | null {
  for (const k of keys) {
    const v = x[k];
    if (typeof v === 'string') {
      const s = v.trim();
      if (s) return s;
    }
    if (typeof v === 'number' && Number.isFinite(v)) {
      return String(v);
    }
  }
  return null;
}

function parseCategoryIdTrail(x: Record<string, unknown>): string[] | undefined {
  const keys = ['categoryIdTrail', 'category_id_trail', 'category_ids', 'categoryIds', 'category_path'];
  for (const k of keys) {
    const v = x[k];
    if (!Array.isArray(v)) continue;
    const ids: string[] = [];
    for (const it of v) {
      if (typeof it === 'string') {
        const t = it.trim();
        if (t) ids.push(t);
      } else if (it && typeof it === 'object' && !Array.isArray(it)) {
        const id = pickStr(it as Record<string, unknown>, 'id', 'category_id', 'categoryId');
        if (id) ids.push(id);
      }
    }
    if (ids.length > 0) return ids;
  }
  return undefined;
}

function pickNum(x: Record<string, unknown>, ...keys: string[]): number | undefined {
  for (const k of keys) {
    const v = x[k];
    if (typeof v === 'number' && Number.isFinite(v)) return v;
    if (typeof v === 'string' && v.trim()) {
      const n = Number(v);
      if (Number.isFinite(n)) return n;
    }
  }
  return undefined;
}

function pickBool(x: Record<string, unknown>, ...keys: string[]): boolean | undefined {
  for (const k of keys) {
    const v = x[k];
    if (typeof v === 'boolean') return v;
    if (typeof v === 'number') {
      if (v === 1) return true;
      if (v === 0) return false;
    }
    if (typeof v === 'string') {
      const s = v.trim().toLowerCase();
      if (s === 'true' || s === '1') return true;
      if (s === 'false' || s === '0') return false;
    }
  }
  return undefined;
}

function buildLocationSnapshot(input: {
  latitude?: number;
  longitude?: number;
  addressRaw?: string | null;
  address?: string | null;
  cityName?: string | null;
  districtName?: string | null;
  countryCode?: string | null;
  street?: string | null;
  houseNumber?: string | null;
  postalCode?: string | null;
}): AdLocationSnapshotDto | undefined {
  const latitude = input.latitude;
  const longitude = input.longitude;
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return undefined;
  const addressLabel = String(input.addressRaw ?? input.address ?? '').trim();
  if (!addressLabel) return undefined;
  return {
    latitude,
    longitude,
    addressLabel,
    countryCode: pickStr(input as unknown as Record<string, unknown>, 'countryCode') ?? undefined,
    districtName: pickStr(input as unknown as Record<string, unknown>, 'districtName') ?? undefined,
    cityName: pickStr(input as unknown as Record<string, unknown>, 'cityName') ?? undefined,
    street: pickStr(input as unknown as Record<string, unknown>, 'street') ?? undefined,
    houseNumber: pickStr(input as unknown as Record<string, unknown>, 'houseNumber') ?? undefined,
    postalCode: pickStr(input as unknown as Record<string, unknown>, 'postalCode') ?? undefined,
  };
}

function resolvePriceAmountAndCurrency(x: Record<string, unknown>): {
  amount?: number;
  currency?: string;
} {
  const flatAmount = pickNum(x, 'price', 'price_amount', 'priceAmount');
  const flatCurrency = pickStr(x, 'currency', 'price_currency', 'priceCurrency');
  if (flatAmount != null) {
    return { amount: flatAmount, currency: flatCurrency ?? undefined };
  }

  const priceRaw = x.price;
  if (!priceRaw || typeof priceRaw !== 'object' || Array.isArray(priceRaw)) {
    return { amount: undefined, currency: flatCurrency ?? undefined };
  }
  const priceObj = priceRaw as Record<string, unknown>;

  const display =
    priceObj.display && typeof priceObj.display === 'object' && !Array.isArray(priceObj.display)
      ? (priceObj.display as Record<string, unknown>)
      : null;
  const original =
    priceObj.original && typeof priceObj.original === 'object' && !Array.isArray(priceObj.original)
      ? (priceObj.original as Record<string, unknown>)
      : null;

  const amount =
    (display ? pickNum(display, 'amount') : undefined) ??
    (original ? pickNum(original, 'amount') : undefined) ??
    pickNum(priceObj, 'amount', 'value');
  const currency =
    (display ? pickStr(display, 'currency') : null) ??
    (original ? pickStr(original, 'currency') : null) ??
    pickStr(priceObj, 'currency') ??
    flatCurrency;

  return {
    amount,
    currency: currency ?? undefined,
  };
}

function resolvePriceFlags(x: Record<string, unknown>): {
  isFree: boolean;
  isExchange: boolean;
  isNegotiable: boolean;
} {
  const optionsRaw = x.options;
  const options =
    optionsRaw && typeof optionsRaw === 'object' && !Array.isArray(optionsRaw)
      ? (optionsRaw as Record<string, unknown>)
      : null;

  const isFree = pickBool(x, 'isFree', 'is_free') ?? (options ? pickBool(options, 'isFree', 'is_free') : undefined);
  const isExchange =
    pickBool(x, 'isExchange', 'is_exchange') ??
    (options ? pickBool(options, 'isExchange', 'is_exchange', 'exchangePossible', 'exchange_possible') : undefined);
  const isNegotiable =
    pickBool(x, 'isNegotiable', 'is_negotiable') ??
    (options ? pickBool(options, 'isNegotiable', 'is_negotiable', 'negotiable') : undefined);

  return {
    isFree: Boolean(isFree),
    isExchange: Boolean(isExchange),
    isNegotiable: Boolean(isNegotiable),
  };
}

function normalizePhoto(raw: unknown): AdPhotoDto | null {
  if (typeof raw === 'string') {
    const url = raw.trim();
    if (!url) return null;
    return { id: `s:${url.slice(0, 96)}`, url, position: 0 };
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const p = raw as Record<string, unknown>;
  const url = pickStr(p, 'url', 'photo_url', 'photoUrl', 'uri', 'src');
  if (!url) return null;
  const id = pickStr(p, 'id', 'photo_id', 'photoId') ?? `u:${url.slice(0, 112)}`;
  const pos = pickNum(p, 'position', 'order', 'sort_order', 'sortOrder') ?? 0;
  return { id, url, position: Number.isFinite(pos) ? pos : 0 };
}

function normalizePaidItem(raw: unknown): AdPaidStatusDto | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const p = raw as Record<string, unknown>;
  const id = pickStr(p, 'id') ?? 'unknown';
  const code = pickStr(p, 'code') ?? '';
  const activeFrom = pickStr(p, 'activeFrom', 'active_from') ?? '';
  const activeUntil = pickStr(p, 'activeUntil', 'active_until') ?? '';
  const status = pickStr(p, 'status') ?? '';
  const autoRenew = Boolean(p.autoRenew ?? p.auto_renew);
  const lastTickAt = pickStr(p, 'lastTickAt', 'last_tick_at');
  return {
    id,
    code,
    activeFrom,
    activeUntil,
    autoRenew,
    status,
    lastTickAt: lastTickAt ?? undefined,
  };
}

/**
 * Приводит элемент `GET /ads/my` (и аналоги) к `AdListItemDto`: camelCase + snake_case от бэка.
 */
export function normalizeAdListItemDto(raw: unknown): AdListItemDto | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const x = raw as Record<string, unknown>;
  const id = pickStr(x, 'id');
  if (!id) return null;

  let latitude = pickNum(x, 'latitude', 'lat');
  let longitude = pickNum(x, 'longitude', 'lng', 'lon');
  let addressRaw = pickStr(x, 'addressRaw', 'address_raw', 'formatted_address', 'formattedAddress');
  let address = pickStr(x, 'address');
  let cityName = pickStr(x, 'city_name', 'cityName');
  let districtName = pickStr(
    x,
    'district_name',
    'districtName',
    'district',
    'area_name',
    'areaName',
    'rayon',
    'microdistrict',
    'locality_name',
    'localityName'
  );
  let regionName = pickStr(x, 'region_name', 'regionName');
  const regionFlat = pickStr(x, 'region');
  let locationLine = pickStr(
    x,
    'location_line',
    'locationLine',
    'location_text',
    'locationText',
    'display_location',
    'displayLocation',
    'geo_title',
    'geoTitle'
  );

  const loc = x.location;
  let countryCode = pickStr(x, 'country_code', 'countryCode');
  let street = pickStr(x, 'street', 'street_name');
  let houseNumber = pickStr(x, 'house_number', 'houseNumber');
  let postalCode = pickStr(x, 'postal_code', 'postalCode', 'zip');
  if (loc && typeof loc === 'object' && !Array.isArray(loc)) {
    const L = loc as Record<string, unknown>;
    latitude = latitude ?? pickNum(L, 'latitude', 'lat');
    longitude = longitude ?? pickNum(L, 'longitude', 'lng', 'lon');
    addressRaw = addressRaw ?? pickStr(L, 'address_raw', 'addressRaw', 'address', 'formatted_address');
    address = address ?? pickStr(L, 'address');
    cityName = cityName ?? pickStr(L, 'city_name', 'cityName');
    districtName =
      districtName ??
      pickStr(L, 'district_name', 'districtName', 'district', 'area_name', 'rayon', 'microdistrict', 'locality_name');
    regionName = regionName ?? pickStr(L, 'region_name', 'regionName');
    countryCode = countryCode ?? pickStr(L, 'country_code', 'countryCode');
    street = street ?? pickStr(L, 'street', 'street_name');
    houseNumber = houseNumber ?? pickStr(L, 'house_number', 'houseNumber');
    postalCode = postalCode ?? pickStr(L, 'postal_code', 'postalCode', 'zip');
    locationLine =
      locationLine ??
      pickStr(L, 'location_line', 'locationLine', 'location_text', 'display_location', 'geo_title');
  }

  const photosRaw = x.photos ?? x.images ?? x.media??x.main_photo;
  let photos: AdPhotoDto[] = Array.isArray(photosRaw)
    ? (photosRaw.map(normalizePhoto).filter(Boolean) as AdPhotoDto[])
    : [];

  if (photos.length === 0) {
    const direct = pickStr(
      x,
      'previewUrl',
      'preview_url',
      'thumbnailUrl',
      'thumbnail_url',
      'main_photo_url',
      'main_photo',
      'mainPhotoUrl',
      'coverUrl',
      'cover_url'
    );
    if (direct) photos = [{ id: 'primary-cover', url: direct, position: 0 }];
  }

  const paidRaw = x.paidStatus ?? x.paid_status;
  const paidStatus: AdPaidStatusDto[] = Array.isArray(paidRaw)
    ? (paidRaw.map(normalizePaidItem).filter(Boolean) as AdPaidStatusDto[])
    : [];

  const attrs = x.attributes;
  const attributes =
    attrs && typeof attrs === 'object' && !Array.isArray(attrs) ? (attrs as Record<string, unknown>) : null;

  const categoryIdFlat = pickStr(x, 'categoryId', 'category_id');
  const subcategoryIdFlat = pickStr(
    x,
    'subcategoryId',
    'subcategory_id',
    'leafCategoryId',
    'leaf_category_id',
  );

  const catObj = x.category;
  const nestedCategoryId =
    catObj && typeof catObj === 'object' && !Array.isArray(catObj)
      ? pickStr(catObj as Record<string, unknown>, 'id')
      : null;

  const subcategoryId = subcategoryIdFlat ?? nestedCategoryId ?? undefined;
  const categoryId = categoryIdFlat ?? undefined;

  const category =
    pickStr(x, 'category', 'category_name', 'categoryName') ??
    (catObj && typeof catObj === 'object' && !Array.isArray(catObj)
      ? pickStr(catObj as Record<string, unknown>, 'name', 'title', 'label')
      : null);

  const createdAt = pickStr(x, 'createdAt', 'created_at');
  const categoryIdTrail = parseCategoryIdTrail(x);
  const normalizedPrice = resolvePriceAmountAndCurrency(x);
  const priceFlags = resolvePriceFlags(x);
  const locationSnapshot = buildLocationSnapshot({
    latitude,
    longitude,
    addressRaw,
    address,
    cityName,
    districtName,
    countryCode,
    street,
    houseNumber,
    postalCode,
  });

  return {
    id,
    title: pickStr(x, 'title'),
    status: pickStr(x, 'status') ?? 'UNKNOWN',
    autoBump: Boolean(x.autoBump ?? x.auto_bump),
    paidStatus,
    previewUrl:
      pickStr(x, 'previewUrl', 'preview_url', 'thumbnailUrl', 'thumbnail_url', 'main_photo_url', 'mainPhotoUrl') ??
      undefined,
    views: pickNum(x, 'views'),
    price: normalizedPrice.amount,
    currency: normalizedPrice.currency,
    createdAt: createdAt ?? undefined,
    photos,
    categoryId,
    subcategoryId,
    categoryIdTrail,
    category: category ?? undefined,
    description: pickStr(x, 'description'),
    attributes: attributes ?? undefined,
    isFree: priceFlags.isFree,
    isExchange: priceFlags.isExchange,
    isNegotiable: priceFlags.isNegotiable,
    isPinned: Boolean(x.isPinned ?? x.is_pinned),
    addressRaw: addressRaw ?? undefined,
    address: address ?? undefined,
    district_name: districtName ?? undefined,
    location_line: locationLine ?? undefined,
    city_name: cityName ?? undefined,
    region_name: regionName ?? undefined,
    region: regionFlat ?? undefined,
    latitude,
    longitude,
    locationSnapshot,
  };
}
