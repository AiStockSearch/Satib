import type { SatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import type { ListingWizardDraft } from '@/features/listing-wizard';
import type { AdsCurrencyDto, AdsMarketDto, AdsRegionDto, CreateAdDto, ResolveLocationResponseDto } from '@/api/ads';

import { normalizeListingAttributesForAdsApi } from '../normalizeListingAttributesForAdsApi';

export type BuildCreateAdDtoResult =
  | { ok: true; payload: CreateAdDto }
  | {
      ok: false;
      reason: 'missing_category' | 'missing_location' | 'missing_city_name' | 'missing_country_code' | 'unknown_region';
    };

function parsePriceAmount(input: string): number | null {
  const trimmed = String(input).trim();
  if (!trimmed) return null;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : null;
}

export function regionCodeToRegionEnum(regionCode: string | null | undefined): AdsRegionDto | null {
  const code = String(regionCode ?? '').trim().toLowerCase();
  if (!code) return null;

  // NOTE: this mapping is client-side heuristic until backend provides enum directly.
  const map: Record<string, AdsRegionDto> = {
    tashkent: 'TASHKENT',
    tashkent_region: 'TASHKENT_REGION',
    samarkand: 'SAMARKAND',
    bukhara: 'BUKHARA',
    namangan: 'NAMANGAN',
    fergana: 'FERGANA',
    andijan: 'ANDIJAN',
    urgench: 'URGENCH',
    nukus: 'NUKUS',
    khorezm: 'KHOREZM',
    karakalpakstan: 'KARAKALPAKSTAN',
    jizzakh: 'JIZZAKH',
    syrdarya: 'SYRDARYA',
    surxondaryo: 'SURXONDARYO',
    qashqadaryo: 'QASHQADARYO',
    navoiy: 'NAVOIY',
  };
  return map[code] ?? null;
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
  const payload: CreateAdDto = {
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
      // OpenAPI: LocationInputDto.region_code is a region identifier from `/location/regions`.
      // We map our resolved region into the same enum-like surface where possible.
      region_code: regionEnum,
      // OpenAPI: LocationInputDto.countryCode enum: UZ|TJ
      countryCode,
      region_name: resolvedLocation?.region_name_ru ?? undefined,
      address_raw: address,
      provider: 'front',
      manual_coord: false,
    },
  };

  return { ok: true, payload };
}

