import type { SatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import type { ListingWizardDraft, LocalMediaItemId } from '@/features/listing-wizard';
import type { AdsCurrencyDto, AdsMarketDto, ResolveLocationResponseDto, UpdateAdDto } from '@/api/ads';

import { regionCodeToRegionEnum } from '../build-create-ad-dto/buildCreateAdDtoFromDraft';
import { normalizeListingAttributesForAdsApi } from '../normalizeListingAttributesForAdsApi';
import { listingRemotePhotoServerId } from '../listingRemoteMediaIds';

type UploadedMediaRef = {
  serverId: string;
  kind: 'photo' | 'video';
};

export type BuildUpdateAdDtoResult =
  | { ok: true; payload: UpdateAdDto }
  | {
      ok: false;
      reason:
        | 'missing_category'
        | 'missing_location'
        | 'missing_city_name'
        | 'missing_country_code'
        | 'unknown_region';
    };

function parsePriceAmount(input: string): number | null {
  const trimmed = String(input).trim();
  if (!trimmed) return null;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : null;
}

function defaultCurrencyForMarket(market: AdsMarketDto): AdsCurrencyDto {
  switch (market) {
    case 'kz':
      return 'KZT';
    case 'tj':
      return 'TJS';
    case 'uz':
    default:
      return 'UZS';
  }
}

export function buildUpdateAdDtoFromDraft(params: {
  draft: ListingWizardDraft;
  settings: SatibRuntimeSettings;
  resolvedLocation: ResolveLocationResponseDto | null;
  uploadedById: Record<LocalMediaItemId, UploadedMediaRef | undefined>;
}): BuildUpdateAdDtoResult {
  const { draft, settings, resolvedLocation, uploadedById } = params;

  const categoryId = draft.subcategoryId ?? draft.categoryId;
  if (!categoryId) return { ok: false, reason: 'missing_category' };

  const lat = draft.location.latitude;
  const lng = draft.location.longitude;
  const address = String(draft.location.addressLabel ?? '').trim();
  if (lat == null || lng == null || !Number.isFinite(lat) || !Number.isFinite(lng) || !address) {
    return { ok: false, reason: 'missing_location' };
  }

  const cityName = String(draft.location.cityName ?? '').trim();
  if (!cityName) return { ok: false, reason: 'missing_city_name' };

  const regionCode = resolvedLocation?.region_code ?? null;
  const regionEnum = regionCodeToRegionEnum(regionCode);
  if (!regionEnum) return { ok: false, reason: 'unknown_region' };

  const countryCodeRaw = String(resolvedLocation?.country_code ?? '').trim().toUpperCase();
  const countryCode = countryCodeRaw === 'UZ' || countryCodeRaw === 'TJ' ? (countryCodeRaw as 'UZ' | 'TJ') : null;
  if (!countryCode) return { ok: false, reason: 'missing_country_code' };

  const price = parsePriceAmount(draft.priceAmount);
  const isNegotiable = Boolean(draft.options.negotiable);
  const isExchange = Boolean(draft.options.exchangePossible);
  const isFree = !isNegotiable && !isExchange && (draft.priceAmount ?? '').trim().length === 0;

  const market = settings.market as AdsMarketDto;

  // PATCH is partial: include only photos we can resolve (remote server ids or successful upload refs).
  // Local slots without upload yet are skipped so text/price/location still persist (OpenAPI optional photoOrder).
  const photoOrder: string[] = [];
  for (const pid of draft.photoIds) {
    const remoteSid = listingRemotePhotoServerId(pid);
    if (remoteSid) {
      photoOrder.push(remoteSid);
      continue;
    }
    const ref = uploadedById[pid];
    if (ref?.kind === 'photo') {
      photoOrder.push(ref.serverId);
    }
  }

  const payload: UpdateAdDto = {
    title: String(draft.title ?? '').trim(),
    description: String(draft.description ?? '').trim(),
    categoryId,
    market,
    region: regionEnum,
    isNegotiable: isNegotiable || undefined,
    isExchange: isExchange || undefined,
    isFree: isFree || undefined,
    ...(price != null && !isFree && !isExchange && !isNegotiable
      ? { price, priceCurrency: defaultCurrencyForMarket(market) }
      : {}),
    attributes: normalizeListingAttributesForAdsApi(draft.characteristics as Record<string, unknown>),
    location: {
      city_name: cityName,
      address,
      lat,
      lng,
      region_code: regionEnum,
      countryCode,
      region_name: resolvedLocation?.region_name_ru ?? undefined,
      address_raw: address,
      provider: 'front',
      manual_coord: false,
    },
    ...(photoOrder.length > 0 ? { photoOrder } : {}),
  };

  return { ok: true, payload };
}
