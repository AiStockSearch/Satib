import type { SatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import type { ListingWizardDraft } from '@/features/listing-wizard';
import type { AdsCurrencyDto, AdsMarketDto, AdsRegionDto, CreateAdDto, ResolveLocationResponseDto } from '@/api/ads';

import { normalizeListingAttributesForAdsApi } from '../normalizeListingAttributesForAdsApi';
import { resolveAdsRegionFromLocation, type RegionResolveSource } from '../resolve-ads-region';
import { extractResolvedLocationFields } from '../resolve-location/extractResolvedLocationFields';

export type BuildCreateAdDtoResult =
  | { ok: true; payload: CreateAdDto; regionResolveSource: RegionResolveSource }
  | {
      ok: false;
      reason: 'missing_category' | 'missing_location' | 'missing_city_name' | 'missing_country_code' | 'unknown_region';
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

export function regionCodeToRegionEnum(regionCode: string | null | undefined): AdsRegionDto | null {
  return resolveAdsRegionFromLocation({ regionCode, regionNameRu: null }).region;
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

export function buildCreateAdDtoFromDraft(params: {
  draft: ListingWizardDraft;
  settings: SatibRuntimeSettings;
  resolvedLocation: ResolveLocationResponseDto | null;
}): BuildCreateAdDtoResult {
  const { draft, settings, resolvedLocation } = params;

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
  const payload: CreateAdDto = {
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
      // OpenAPI: LocationInputDto.region_code accepts provider region identifier.
      // For UZ/TJ we prefer mapped enum surface, for RU/KZ keep provider value.
      region_code: locationRegionCode,
      // OpenAPI: LocationInputDto.countryCode enum: UZ|TJ|RU|KZ
      countryCode,
      region_name: extracted.regionNameRuRaw || undefined,
      address_raw: address,
      provider: 'front',
      manual_coord: false,
    },
  };

  return { ok: true, payload, regionResolveSource: regionResolved.source };
}

