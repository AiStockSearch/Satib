import type { AdListItemDto } from '@/api/ads';
import type { ListingWizardDraft } from '@/features/listing-wizard';
import {
  createInitialListingWizardDraft,
  defaultListingWizardCurrencyForMarket,
  type ListingWizardMarket,
} from '@/features/listing-wizard/model/listingWizardState';

import { LISTING_REMOTE_PHOTO_ID_PREFIX } from '../listingRemoteMediaIds';
import { pickListingWizardCategoryLookupId } from './pickListingWizardCategoryLookupId';

function normalizeHydratedCurrency(raw: unknown): ListingWizardDraft['priceCurrency'] | null {
  const normalized = String(raw ?? '')
    .trim()
    .toUpperCase();
  if (normalized === 'UZS' || normalized === 'USD' || normalized === 'KZT' || normalized === 'TJS') {
    return normalized;
  }
  if (normalized === 'SOM') return 'UZS';
  if (normalized === 'TENGE') return 'KZT';
  if (normalized === 'SOMONI') return 'TJS';
  return null;
}

/**
 * Черновик мастера из элемента списка «Мои объявления» (`GET /ads/my`).
 * `categoryPath` пустой — заполняется при появлении дерева категорий (см. connector).
 * Ответ API перед гидратацией желательно прогонять через `normalizeAdListItemDto` (snake_case → camelCase).
 */
export function hydrateListingWizardDraftFromAdListItem(
  dto: AdListItemDto,
  options?: { market?: ListingWizardMarket | string | null },
): ListingWizardDraft {
  const base = createInitialListingWizardDraft(options?.market);
  const title = String(dto.title ?? '').trim();
  const description = String(dto.description ?? '').trim();
  const categoryId = pickListingWizardCategoryLookupId(dto);

  const lat =
    typeof dto.locationSnapshot?.latitude === 'number' && Number.isFinite(dto.locationSnapshot.latitude)
      ? dto.locationSnapshot.latitude
      : typeof dto.latitude === 'number' && Number.isFinite(dto.latitude)
        ? dto.latitude
        : null;
  const lng =
    typeof dto.locationSnapshot?.longitude === 'number' && Number.isFinite(dto.locationSnapshot.longitude)
      ? dto.locationSnapshot.longitude
      : typeof dto.longitude === 'number' && Number.isFinite(dto.longitude)
        ? dto.longitude
        : null;
  const addressLabel =
    String(dto.locationSnapshot?.addressLabel ?? dto.addressRaw ?? dto.address ?? '')
      .trim()
      .replace(/\s+/g, ' ') ||
    [dto.city_name, dto.region_name].filter(Boolean).join(', ').trim();

  const photos = Array.isArray(dto.photos) ? [...dto.photos].sort((a, b) => Number(a?.position ?? 0) - Number(b?.position ?? 0)) : [];
  const mediaById = { ...base.mediaById };
  const photoIds: string[] = [];
  for (const p of photos) {
    const url = String(p?.url ?? '').trim();
    const pid = String(p?.id ?? '').trim();
    if (!url || !pid) continue;
    const localId = `${LISTING_REMOTE_PHOTO_ID_PREFIX}${pid}`;
    photoIds.push(localId);
    mediaById[localId] = {
      id: localId,
      kind: 'photo',
      localUri: url,
      meta: { kind: 'photo', uri: url },
    };
  }

  const priceNum = typeof dto.price === 'number' && Number.isFinite(dto.price) ? dto.price : null;
  const priceStr = priceNum != null ? String(Math.trunc(priceNum)) : '';

  const isNegotiable = Boolean(dto.isNegotiable);
  const isExchange = Boolean(dto.isExchange);
  const isFree = Boolean(dto.isFree);
  const explicitCurrency = normalizeHydratedCurrency(dto.currency);
  const fallbackCurrency = defaultListingWizardCurrencyForMarket(options?.market);

  const rawAttrs = dto.attributes;
  const characteristics: Record<string, string | string[] | boolean> =
    rawAttrs && typeof rawAttrs === 'object' && !Array.isArray(rawAttrs)
      ? (rawAttrs as Record<string, string | string[] | boolean>)
      : {};

  const categoryIdTrail =
    Array.isArray(dto.categoryIdTrail) && dto.categoryIdTrail.length > 0
      ? dto.categoryIdTrail.map((x) => String(x).trim()).filter(Boolean)
      : null;
  const categoryBreadcrumbLabel =
    typeof dto.category === 'string' && dto.category.trim() ? dto.category.trim() : null;

  return {
    ...base,
    title,
    description,
    categoryId,
    subcategoryId: null,
    categoryPath: [],
    categoryIdTrail,
    categoryBreadcrumbLabel,
    location: {
      ...base.location,
      latitude: lat,
      longitude: lng,
      addressLabel,
      cityName: typeof dto.city_name === 'string' ? dto.city_name : undefined,
      districtName: dto.locationSnapshot?.districtName,
      street: dto.locationSnapshot?.street,
      houseNumber: dto.locationSnapshot?.houseNumber,
      postalCode: dto.locationSnapshot?.postalCode,
      regionName:
        typeof dto.region_name === 'string'
          ? dto.region_name
          : typeof dto.region === 'string'
            ? dto.region
            : undefined,
    },
    characteristics,
    mediaById,
    photoIds,
    videoIds: [],
    priceAmount: isNegotiable || isExchange || isFree ? '' : priceStr,
    priceCurrency: explicitCurrency ?? fallbackCurrency,
    options: {
      exchangePossible: isExchange,
      deliveryAvailable: base.options.deliveryAvailable,
      negotiable: isNegotiable,
    },
  };
}
