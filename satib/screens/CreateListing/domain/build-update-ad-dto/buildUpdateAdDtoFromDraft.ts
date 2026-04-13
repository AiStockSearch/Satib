import type { SatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import type { ListingWizardDraft, LocalMediaItemId } from '@/features/listing-wizard';
import type { AdsCurrencyDto, AdsMarketDto, ResolveLocationResponseDto, UpdateAdDto } from '@/api/ads';

import { normalizeListingAttributesForAdsApi } from '../normalizeListingAttributesForAdsApi';
import { listingRemotePhotoServerId } from '../listingRemoteMediaIds';
import { resolveAdsRegionFromLocation, type RegionResolveSource } from '../resolve-ads-region';
import { extractResolvedLocationFields } from '../resolve-location/extractResolvedLocationFields';

type UploadedMediaRef = {
  serverId: string;
  kind: 'photo' | 'video';
};

export type BuildUpdateAdDtoResult =
  | { ok: true; payload: UpdateAdDto; regionResolveSource: RegionResolveSource }
  | {
      ok: false;
      reason:
        | 'missing_category'
        | 'missing_location'
        | 'missing_city_name'
        | 'missing_country_code'
        | 'unknown_region';
      regionResolveSource?: RegionResolveSource;
    };

type SupportedCountryCode = 'UZ' | 'TJ' | 'RU' | 'KZ';
const STRICT_REGION_COUNTRIES: SupportedCountryCode[] = ['UZ', 'TJ'];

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

  const extracted = extractResolvedLocationFields(resolvedLocation);
  const cityName = String(draft.location.cityName ?? '').trim() || extracted.cityNameRaw;
  if (!cityName) return { ok: false, reason: 'missing_city_name' };
  const countryCodeRaw = extracted.countryCodeRaw;
  const countryCode =
    countryCodeRaw === 'UZ' || countryCodeRaw === 'TJ' || countryCodeRaw === 'RU' || countryCodeRaw === 'KZ'
      ? (countryCodeRaw as SupportedCountryCode)
      : null;
  if (!countryCode) return { ok: false, reason: 'missing_country_code' };

  const regionResolved = resolveAdsRegionFromLocation({
    regionCode: extracted.regionCodeRaw,
    regionNameRu: extracted.regionNameRuRaw,
  });
  const rawRegionCode = extracted.regionCodeRaw;
  const fallbackRegionCode = extracted.regionNameRuRaw;
  const locationRegionCode = regionResolved.region ?? (rawRegionCode || fallbackRegionCode);
  const strictRegionRequired = STRICT_REGION_COUNTRIES.includes(countryCode);
  if (!locationRegionCode || (strictRegionRequired && !regionResolved.region)) {
    return { ok: false, reason: 'unknown_region', regionResolveSource: regionResolved.source };
  }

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
    ...(regionResolved.region ? { region: regionResolved.region } : {}),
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
      region_code: locationRegionCode,
      countryCode,
      region_name: extracted.regionNameRuRaw || undefined,
      address_raw: address,
      provider: 'front',
      manual_coord: false,
    },
    ...(photoOrder.length > 0 ? { photoOrder } : {}),
  };

  return { ok: true, payload, regionResolveSource: regionResolved.source };
}
