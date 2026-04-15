import type { SatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import type { ListingWizardDraft } from '@/features/listing-wizard';
import type { AdsRegionDto, CreateAdDto, ResolveLocationResponseDto } from '@/api/ads';

import { resolveAdsRegionFromLocation, type RegionResolveSource } from '../resolve-ads-region';
import { createListingAssemblerOrchestrator } from '../assembler/CreateListingAssemblerOrchestrator';

export type BuildCreateAdDtoResult =
  | { ok: true; payload: CreateAdDto; regionResolveSource: RegionResolveSource }
  | {
      ok: false;
      reason: 'missing_category' | 'missing_location' | 'missing_city_name' | 'missing_country_code' | 'unknown_region';
      regionResolveSource?: RegionResolveSource;
    };

type BuildCreateAdDtoFailureReason = Extract<BuildCreateAdDtoResult, { ok: false }>['reason'];

export function regionCodeToRegionEnum(regionCode: string | null | undefined): AdsRegionDto | null {
  return resolveAdsRegionFromLocation({ regionCode, regionNameRu: null }).region;
}

function mapErrorKeyToLegacyReason(
  errorKey: string | undefined,
): BuildCreateAdDtoFailureReason {
  switch (errorKey) {
    case 'missing_category':
    case 'missing_location':
    case 'missing_city_name':
    case 'missing_country_code':
    case 'unknown_region':
      return errorKey;
    default:
      return 'missing_location';
  }
}

export function buildCreateAdDtoFromDraft(params: {
  draft: ListingWizardDraft;
  settings: SatibRuntimeSettings;
  resolvedLocation: ResolveLocationResponseDto | null;
}): BuildCreateAdDtoResult {
  const { draft, settings, resolvedLocation } = params;
  const orchestrator = createListingAssemblerOrchestrator();
  const assembled = orchestrator.assembleCreate({
    draft,
    settings,
    resolvedLocation,
  });

  if (!assembled.isValid || assembled.status !== 'success' || !assembled.payload) {
    return {
      ok: false,
      reason: mapErrorKeyToLegacyReason(assembled.errorKey),
      regionResolveSource: assembled.diagnostics.regionResolveSource as RegionResolveSource | undefined,
    };
  }

  return {
    ok: true,
    payload: assembled.payload as CreateAdDto,
    regionResolveSource: assembled.diagnostics.regionResolveSource as RegionResolveSource,
  };
}

