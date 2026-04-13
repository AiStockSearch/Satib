import type { ListingWizardDraft, LocalMediaItemId } from '@/features/listing-wizard';
import type { SatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';

import { buildCreateAdDtoFromDraft } from '../build-create-ad-dto';
import { buildUpdateAdDtoFromDraft } from '../build-update-ad-dto';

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

  const lat = draft.location.latitude;
  const lng = draft.location.longitude;
  if (lat == null || lng == null || !Number.isFinite(lat) || !Number.isFinite(lng)) {
    return { kind: 'blocked', reason: 'missing_location' };
  }

  let resolved;
  try {
    resolved = await ports.resolveLocation({ latitude: lat, longitude: lng });
  } catch (error) {
    return { kind: 'failed', error };
  }

  if (intent.kind === 'update') {
    const buildRes = buildUpdateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: resolved,
      uploadedById,
    });
    if (!buildRes.ok) {
      return {
        kind: 'blocked',
        reason: buildRes.reason,
        diagnostics: { regionResolveSource: buildRes.regionResolveSource },
      };
    }
    try {
      await ports.updateAd(intent.adId, buildRes.payload);
      return { kind: 'success', adId: intent.adId, diagnostics: { regionResolveSource: buildRes.regionResolveSource } };
    } catch (error) {
      return { kind: 'failed', error };
    }
  }

  const buildRes = buildCreateAdDtoFromDraft({
    draft,
    settings,
    resolvedLocation: resolved,
  });
  if (!buildRes.ok) {
    return {
      kind: 'blocked',
      reason: buildRes.reason,
      diagnostics: { regionResolveSource: buildRes.regionResolveSource },
    };
  }
  try {
    const created = await ports.createAd(buildRes.payload);
    const adId = extractAdIdFromCreateResponse(created) ?? undefined;
    return { kind: 'success', adId, diagnostics: { regionResolveSource: buildRes.regionResolveSource } };
  } catch (error) {
    return { kind: 'failed', error };
  }
}
