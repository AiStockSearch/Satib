import type { ListingWizardDraft, LocalMediaItemId } from '@/features/listing-wizard';
import type { SatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import { validateListingCoordinateAddressMatch } from '@/core/location-kit';
import { uiLogInfo, uiLogWarn } from '@/core/logger';

import { buildCreateAdDtoFromDraft } from '../build-create-ad-dto';
import { buildUpdateAdDtoFromDraft } from '../build-update-ad-dto';
import { extractResolvedLocationFields } from '../resolve-location/extractResolvedLocationFields';

import type { ListingAdPersistPorts } from './ports';
import type { ListingAdPersistResult, ListingAdSubmitIntent } from './types';

type UploadedMediaRef = {
  serverId: string;
  kind: 'photo' | 'video';
};

function extractAdIdFromCreateResponse(input: unknown): string | null {
  if (!input || typeof input !== 'object') return null;
  const x = input as Record<string, unknown>;
  const directId = typeof x.id === 'string' ? x.id.trim() : '';
  if (directId) return directId;
  const data = x.data;
  if (data && typeof data === 'object') {
    const nestedId = typeof (data as Record<string, unknown>).id === 'string' ? String((data as Record<string, unknown>).id).trim() : '';
    if (nestedId) return nestedId;
  }
  return null;
}

export type RunListingAdPersistPhaseInput = {
  draft: ListingWizardDraft;
  settings: SatibRuntimeSettings;
  intent: ListingAdSubmitIntent;
  uploadedById: Record<LocalMediaItemId, UploadedMediaRef | undefined>;
  ports: ListingAdPersistPorts;
};

/**
 * Фаза PERSIST: координаты → resolveLocation → build DTO → createAd | updateAd.
 * Без медиа-подготовки и без React.
 */
export async function runListingAdPersistPhase(input: RunListingAdPersistPhaseInput): Promise<ListingAdPersistResult> {
  const { draft, settings, intent, uploadedById, ports } = input;

  uiLogInfo('listingAdPersist.start', {
    intentKind: intent.kind,
    hasCategoryId: Boolean(String(draft.categoryId ?? '').trim()),
    hasAddressLabel: Boolean(String(draft.location.addressLabel ?? '').trim()),
    hasCityName: Boolean(String(draft.location.cityName ?? '').trim()),
    hasDistrictName: Boolean(String(draft.location.districtName ?? '').trim()),
    hasStreet: Boolean(String(draft.location.street ?? '').trim()),
    hasHouseNumber: Boolean(String(draft.location.houseNumber ?? '').trim()),
    hasPostalCode: Boolean(String(draft.location.postalCode ?? '').trim()),
    photoIdsCount: draft.photoIds.length,
    videoIdsCount: draft.videoIds.length,
    uploadedMediaRefsCount: Object.keys(uploadedById).length,
    market: settings.market,
    locale: settings.locale,
  });

  const lat = draft.location.latitude;
  const lng = draft.location.longitude;
  if (lat == null || lng == null || !Number.isFinite(lat) || !Number.isFinite(lng)) {
    uiLogWarn('listingAdPersist.blocked_missing_coordinates', {
      latitude: lat ?? null,
      longitude: lng ?? null,
      intentKind: intent.kind,
    });
    return { kind: 'blocked', reason: 'missing_location' };
  }

  let resolved;
  try {
    resolved = await ports.resolveLocation({ latitude: lat, longitude: lng });
    uiLogInfo('listingAdPersist.resolve_location.success', {
      intentKind: intent.kind,
      latitude: lat,
      longitude: lng,
      regionCode: String((resolved as { region_code?: string | null })?.region_code ?? '').trim() || null,
      countryCode: String((resolved as { country_code?: string | null })?.country_code ?? '').trim() || null,
    });
  } catch (error) {
    uiLogWarn('listingAdPersist.resolve_location.failed', {
      intentKind: intent.kind,
      error,
    });
    return { kind: 'failed', error };
  }

  const resolvedFields = extractResolvedLocationFields(resolved);
  const locationValidation = validateListingCoordinateAddressMatch(
    {
      addressLabel: String(draft.location.addressLabel ?? '').trim(),
      latitude: lat,
      longitude: lng,
      countryCode: resolvedFields.countryCodeRaw || undefined,
      districtName: String(draft.location.districtName ?? '').trim() || undefined,
      cityName: String(draft.location.cityName ?? '').trim() || undefined,
      street: String(draft.location.street ?? '').trim() || undefined,
      houseNumber: String(draft.location.houseNumber ?? '').trim() || undefined,
      postalCode: String(draft.location.postalCode ?? '').trim() || undefined,
    },
    // Не блокируем публикацию только из-за отсутствия полного набора
    // структурированных полей (street/house/postal), если координаты и адресная строка валидны.
    { requireFullAddress: false }
  );
  if (!locationValidation.ok) {
    uiLogWarn('listingAdPersist.blocked_location_validation', {
      intentKind: intent.kind,
      errorKey: locationValidation.errorKey,
      missingFields:
        'missingFields' in locationValidation ? (locationValidation.missingFields ?? []).join(',') : undefined,
      hasAddressLabel: Boolean(String(draft.location.addressLabel ?? '').trim()),
      hasCityName: Boolean(String(draft.location.cityName ?? '').trim()),
      hasDistrictName: Boolean(String(draft.location.districtName ?? '').trim()),
      hasStreet: Boolean(String(draft.location.street ?? '').trim()),
      hasHouseNumber: Boolean(String(draft.location.houseNumber ?? '').trim()),
      hasPostalCode: Boolean(String(draft.location.postalCode ?? '').trim()),
    });
    return { kind: 'blocked', reason: 'missing_location' };
  }

  if (intent.kind === 'update') {
    const buildRes = buildUpdateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: resolved,
      uploadedById,
    });
    if (!buildRes.ok) {
      uiLogWarn('listingAdPersist.build_update.blocked', {
        reason: buildRes.reason,
        regionResolveSource: buildRes.regionResolveSource ?? null,
      });
      return {
        kind: 'blocked',
        reason: buildRes.reason,
        diagnostics: { regionResolveSource: buildRes.regionResolveSource },
      };
    }
    uiLogInfo('listingAdPersist.build_update.success', {
      intentKind: intent.kind,
      hasLocation: Boolean(buildRes.payload.location),
      hasRegion: Boolean(buildRes.payload.region),
      hasAttributes: Boolean(buildRes.payload.attributes && Object.keys(buildRes.payload.attributes).length > 0),
      photoOrderCount: Array.isArray(buildRes.payload.photoOrder) ? buildRes.payload.photoOrder.length : 0,
    });
    try {
      await ports.updateAd(intent.adId, buildRes.payload);
      uiLogInfo('listingAdPersist.update.success', {
        adId: intent.adId,
        regionResolveSource: buildRes.regionResolveSource ?? null,
      });
      return { kind: 'success', adId: intent.adId, diagnostics: { regionResolveSource: buildRes.regionResolveSource } };
    } catch (error) {
      uiLogWarn('listingAdPersist.update.failed', {
        adId: intent.adId,
        error,
      });
      return { kind: 'failed', error };
    }
  }

  const buildRes = buildCreateAdDtoFromDraft({
    draft,
    settings,
    resolvedLocation: resolved,
  });
  if (!buildRes.ok) {
    uiLogWarn('listingAdPersist.build_create.blocked', {
      reason: buildRes.reason,
      regionResolveSource: buildRes.regionResolveSource ?? null,
    });
    return {
      kind: 'blocked',
      reason: buildRes.reason,
      diagnostics: { regionResolveSource: buildRes.regionResolveSource },
    };
  }
  uiLogInfo('listingAdPersist.build_create.success', {
    intentKind: intent.kind,
    hasLocation: Boolean(buildRes.payload.location),
    hasRegion: Boolean(buildRes.payload.region),
    hasAttributes: Boolean(buildRes.payload.attributes && Object.keys(buildRes.payload.attributes).length > 0),
    hasIdempotencyKey: Boolean((buildRes.payload as { idempotencyKey?: string }).idempotencyKey),
  });
  try {
    const created = await ports.createAd(buildRes.payload);
    const adId = extractAdIdFromCreateResponse(created) ?? undefined;
    uiLogInfo('listingAdPersist.create.success', {
      adId: adId ?? null,
      regionResolveSource: buildRes.regionResolveSource ?? null,
    });
    return { kind: 'success', adId, diagnostics: { regionResolveSource: buildRes.regionResolveSource } };
  } catch (error) {
    uiLogWarn('listingAdPersist.create.failed', {
      error,
    });
    return { kind: 'failed', error };
  }
}
