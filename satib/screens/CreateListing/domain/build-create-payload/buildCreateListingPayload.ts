import type { ListingWizardDraft, LocalMediaItemId } from '@/features/listing-wizard';

import type { BuildCreateListingPayloadResult, CreateListingUploadedMediaRef, CreateListingPayload } from './types';

function parsePriceAmount(input: string): number | null {
  const trimmed = String(input).trim();
  if (trimmed.length === 0) return null;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : null;
}

export function buildCreateListingPayload(params: {
  draft: ListingWizardDraft;
  uploadedById: Record<LocalMediaItemId, CreateListingUploadedMediaRef | undefined>;
}): BuildCreateListingPayloadResult {
  const { draft, uploadedById } = params;

  const missingIds: LocalMediaItemId[] = [];

  const photoServerIds: string[] = [];
  for (const id of draft.photoIds) {
    const ref = uploadedById[id];
    if (!ref || ref.kind !== 'photo') {
      missingIds.push(id);
      continue;
    }
    photoServerIds.push(ref.serverId);
  }

  const videoServerIds: string[] = [];
  for (const id of draft.videoIds) {
    const ref = uploadedById[id];
    if (!ref || ref.kind !== 'video') {
      missingIds.push(id);
      continue;
    }
    videoServerIds.push(ref.serverId);
  }

  if (missingIds.length > 0) {
    return { ok: false, reason: 'missing_uploaded_refs', missingIds };
  }

  const coverPhotoServerId = photoServerIds[0] ?? null;

  const payload: CreateListingPayload = {
    title: draft.title,
    categoryId: draft.categoryId,
    subcategoryId: draft.subcategoryId,
    location: {
      latitude: draft.location.latitude,
      longitude: draft.location.longitude,
      addressLabel: draft.location.addressLabel,
    },
    characteristics: draft.characteristics as Record<string, unknown>,
    description: draft.description,
    priceAmount: parsePriceAmount(draft.priceAmount),
    options: { ...draft.options },
    contactPhone: draft.contactPhone,
    media: {
      photoServerIds,
      videoServerIds,
      coverPhotoServerId,
    },
  };

  return { ok: true, payload };
}

