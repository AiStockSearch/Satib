import type {
  AdsCurrencyDto,
  AdsMarketDto,
  AdsRegionDto,
  CreateAdDto,
  ResolveLocationResponseDto,
  UpdateAdDto,
} from '@/api/ads';
import type { SatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import type { ListingWizardDraft, LocalMediaItemId } from '@/features/listing-wizard';

import { normalizeListingAttributesForAdsApi } from '../normalizeListingAttributesForAdsApi';
import { listingRemotePhotoServerId } from '../listingRemoteMediaIds';
import { resolveAdsRegionFromLocation } from '../resolve-ads-region';
import { extractResolvedLocationFields } from '../resolve-location/extractResolvedLocationFields';
import {
  createCategoryPolicy,
  createContactsPolicy,
  createLocationPolicy,
  createMediaPublishPolicy,
  createPricePolicy,
} from '../policies';
import type { AssembleBaseResult } from './CreateListingAssembler.types';

type UploadedMediaRef = {
  serverId: string;
  kind: 'photo' | 'video';
};
type SupportedCountryCode = 'UZ' | 'TJ' | 'RU' | 'KZ';

type AssembleInput = {
  draft: ListingWizardDraft;
  settings: SatibRuntimeSettings;
  resolvedLocation: ResolveLocationResponseDto | null;
};

type AssembleUpdateInput = AssembleInput & {
  uploadedById: Record<LocalMediaItemId, UploadedMediaRef | undefined>;
  currentCharacteristics?: Record<string, unknown>;
};

export function createListingAssemblerOrchestrator() {
  const categoryPolicy = createCategoryPolicy();
  const locationPolicy = createLocationPolicy();
  const pricePolicy = createPricePolicy();
  const contactsPolicy = createContactsPolicy();
  const mediaPublishPolicy = createMediaPublishPolicy();

  const strictRegionCountries = new Set(['UZ', 'TJ']);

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

  function invalid<TPayload>(
    errorKey: string,
    nextAction: AssembleBaseResult<TPayload>['nextAction'],
    diagnostics: AssembleBaseResult<TPayload>['diagnostics'] = {},
  ): AssembleBaseResult<TPayload> {
    return {
      isValid: false,
      status: 'invalid',
      errorKey,
      nextAction,
      diagnostics,
    };
  }

  function resolveLocationDetails(input: AssembleInput) {
    const extracted = extractResolvedLocationFields(input.resolvedLocation);
    const cityName = String(input.draft.location.cityName ?? '').trim() || extracted.cityNameRaw;
    const countryCodeRaw = extracted.countryCodeRaw;
    const countryCode: SupportedCountryCode | null =
      countryCodeRaw === 'UZ' || countryCodeRaw === 'TJ' || countryCodeRaw === 'RU' || countryCodeRaw === 'KZ'
        ? countryCodeRaw
        : null;
    const regionResolved = resolveAdsRegionFromLocation({
      regionCode: extracted.regionCodeRaw,
      regionNameRu: extracted.regionNameRuRaw,
    });
    const locationRegionCode = regionResolved.region ?? (extracted.regionCodeRaw || extracted.regionNameRuRaw);

    return {
      cityName,
      countryCode,
      extracted,
      regionResolved,
      locationRegionCode,
    };
  }

  function buildBasePayloadFields(input: AssembleInput): {
    ok: true;
    payloadBase: {
      title: string;
      description: string;
      categoryId: string;
      market: AdsMarketDto;
      region?: AdsRegionDto;
      attributes: Record<string, unknown>;
      location: {
        city_name: string;
        address: string;
        lat: number;
        lng: number;
        region_code: string;
        countryCode: 'UZ' | 'TJ' | 'RU' | 'KZ';
        region_name?: string;
        address_raw: string;
        provider: 'front';
        manual_coord: false;
      };
    };
    diagnostics: AssembleBaseResult<CreateAdDto>['diagnostics'];
  } | { ok: false; result: AssembleBaseResult<CreateAdDto> } {
    const categoryValidation = categoryPolicy.validateCategory(input.draft);
    if (!categoryValidation.isValid) {
      return { ok: false, result: invalid('missing_category', 'fix_category') };
    }
    const category = categoryPolicy.resolveCategoryForSubmit(input.draft);
    if (!category.categoryId) {
      return { ok: false, result: invalid('missing_category', 'fix_category') };
    }

    const locationValidation = locationPolicy.validateLocation({ draft: input.draft });
    if (!locationValidation.isValid) {
      return { ok: false, result: invalid('missing_location', 'open_map') };
    }

    const locationDetails = resolveLocationDetails(input);
    if (!locationDetails.cityName) {
      return { ok: false, result: invalid('missing_city_name', 'open_map') };
    }
    if (!locationDetails.countryCode) {
      return { ok: false, result: invalid('missing_country_code', 'open_map') };
    }
    if (
      !locationDetails.locationRegionCode ||
      (strictRegionCountries.has(locationDetails.countryCode) && !locationDetails.regionResolved.region)
    ) {
      return {
        ok: false,
        result: invalid('unknown_region', 'open_map', { regionResolveSource: locationDetails.regionResolved.source }),
      };
    }

    const priceMode = pricePolicy.resolvePriceMode(input.draft);
    const priceFields = pricePolicy.buildPriceFields({ draft: input.draft, market: input.settings.market as AdsMarketDto });
    if ('errorKey' in priceFields && typeof priceFields.errorKey === 'string') {
      return { ok: false, result: invalid(priceFields.errorKey || 'invalid_price_amount', 'fix_price') };
    }

    const contactsMeta = contactsPolicy.buildContactsMeta({ draft: input.draft, userId: null });
    const location = input.draft.location;
    const address = String(location.addressLabel ?? '').trim();
    const market = input.settings.market as AdsMarketDto;

    const payloadBase = {
      title: String(input.draft.title ?? '').trim(),
      description: String(input.draft.description ?? '').trim(),
      categoryId: category.categoryId,
      market,
      ...(locationDetails.regionResolved.region ? { region: locationDetails.regionResolved.region } : {}),
      ...priceFields,
      attributes: normalizeListingAttributesForAdsApi(input.draft.characteristics as Record<string, unknown>),
      location: {
        city_name: locationDetails.cityName,
        address,
        lat: location.latitude as number,
        lng: location.longitude as number,
        region_code: locationDetails.locationRegionCode,
        countryCode: locationDetails.countryCode as SupportedCountryCode,
        region_name: locationDetails.extracted.regionNameRuRaw || undefined,
        address_raw: address,
        provider: 'front' as const,
        manual_coord: false as const,
      },
    };

    return {
      ok: true,
      payloadBase,
      diagnostics: {
        regionResolveSource: locationDetails.regionResolved.source,
        priceDecision: priceMode.mode,
        hasEmail: contactsMeta.hasEmail,
        hasPhone: contactsMeta.hasPhone,
        hasUserId: contactsMeta.hasUserId,
      },
    };
  }

  return {
    assembleCreate(input: AssembleInput): AssembleBaseResult<CreateAdDto> {
      const base = buildBasePayloadFields(input);
      if (!base.ok) return base.result;
      return {
        isValid: true,
        status: 'success',
        nextAction: 'submit',
        payload: base.payloadBase,
        diagnostics: base.diagnostics,
      };
    },

    assembleUpdate(input: AssembleUpdateInput): AssembleBaseResult<UpdateAdDto> {
      const base = buildBasePayloadFields(input);
      if (!base.ok) return base.result;

      const market = input.settings.market as AdsMarketDto;
      const priceMode = pricePolicy.resolvePriceMode(input.draft);
      const resolvedCurrency = pricePolicy.resolveCurrency({ draft: input.draft, market });
      const normalizedPriceAmount = String(input.draft.priceAmount ?? '').trim();
      const parsedUpdatePrice = Number(normalizedPriceAmount);
      const explicitPriceCurrency =
        priceMode.mode === 'fixed'
          ? input.draft.priceCurrency ?? resolvedCurrency.currency ?? defaultCurrencyForMarket(market)
          : undefined;

      const photoOrder: string[] = [];
      for (const pid of input.draft.photoIds) {
        const remoteSid = listingRemotePhotoServerId(pid);
        if (remoteSid) {
          photoOrder.push(remoteSid);
          continue;
        }
        const ref = input.uploadedById[pid];
        if (ref?.kind === 'photo') {
          photoOrder.push(ref.serverId);
        }
      }

      const uploadNeed = mediaPublishPolicy.resolveUploadNeed({ draft: input.draft });
      const categoryMerge = input.currentCharacteristics
        ? categoryPolicy.mergeCharacteristicsForUpdate({
            draft: input.draft,
            currentCharacteristics: input.currentCharacteristics,
          })
        : null;

      const payload: UpdateAdDto = {
        ...base.payloadBase,
        ...(priceMode.mode === 'fixed' && normalizedPriceAmount && Number.isFinite(parsedUpdatePrice)
          ? { price: parsedUpdatePrice, priceCurrency: explicitPriceCurrency }
          : {}),
        ...(photoOrder.length > 0 ? { photoOrder } : {}),
      };

      return {
        isValid: true,
        status: 'success',
        nextAction: uploadNeed.shouldUploadMedia ? 'upload_media' : 'submit',
        payload,
        diagnostics: {
          ...base.diagnostics,
          shouldUploadMedia: uploadNeed.shouldUploadMedia,
          ...(categoryMerge ? { shouldMergeCharacteristics: categoryMerge.shouldMerge } : {}),
        },
      };
    },
  };
}
