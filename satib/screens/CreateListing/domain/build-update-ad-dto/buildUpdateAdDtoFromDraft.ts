import type { SatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import type { ListingWizardDraft, LocalMediaItemId } from '@/features/listing-wizard';
import type { ResolveLocationResponseDto, UpdateAdDto } from '@/api/ads';

import type { RegionResolveSource } from '../resolve-ads-region';
import { createListingAssemblerOrchestrator } from '../assembler/CreateListingAssemblerOrchestrator';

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

type BuildUpdateAdDtoFailureReason = Extract<BuildUpdateAdDtoResult, { ok: false }>['reason'];

function mapErrorKeyToLegacyReason(
  errorKey: string | undefined,
): BuildUpdateAdDtoFailureReason {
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

export function buildUpdateAdDtoFromDraft(params: {
  draft: ListingWizardDraft;
  settings: SatibRuntimeSettings;
  resolvedLocation: ResolveLocationResponseDto | null;
  uploadedById: Record<LocalMediaItemId, UploadedMediaRef | undefined>;
}): BuildUpdateAdDtoResult {
  const { draft, settings, resolvedLocation, uploadedById } = params;
  const orchestrator = createListingAssemblerOrchestrator();
  const assembled = orchestrator.assembleUpdate({
    draft,
    settings,
    resolvedLocation,
    uploadedById,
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
    payload: assembled.payload as UpdateAdDto,
    regionResolveSource: assembled.diagnostics.regionResolveSource as RegionResolveSource,
  };
}
