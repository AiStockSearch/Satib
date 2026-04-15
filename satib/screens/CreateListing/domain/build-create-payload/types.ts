import type { ListingWizardDraft, LocalMediaItemId } from '@/features/listing-wizard';
import type { MediaPolicy } from '../mediaPolicy/types';

export type CreateListingUploadedMediaRef = {
  serverId: string;
  kind: 'photo' | 'video';
};

export type CreateListingPayload = {
  title: string;
  categoryId: string | null;
  subcategoryId: string | null;
  location: {
    latitude: number | null;
    longitude: number | null;
    addressLabel: string;
  };
  characteristics: Record<string, unknown>;
  description: string;
  priceAmount: number | null;
  options: {
    exchangePossible: boolean;
    deliveryAvailable: boolean;
    negotiable: boolean;
  };
  contactPhone: string;
  media: {
    photoServerIds: string[];
    videoServerIds: string[];
    coverPhotoServerId: string | null;
  };
};

export type MediaPolicyViolationCode =
  | 'video_not_allowed'
  | 'video_limit_reached'
  | 'video_too_long';

export type BuildCreateListingPayloadParams = {
  draft: ListingWizardDraft;
  uploadedById: Record<LocalMediaItemId, CreateListingUploadedMediaRef | undefined>;
  mediaPolicy?: MediaPolicy;
};

export type BuildCreateListingPayloadResult =
  | { ok: true; payload: CreateListingPayload }
  | { ok: false; reason: 'missing_uploaded_refs'; missingIds: LocalMediaItemId[] }
  | { ok: false; reason: 'media_policy_violation'; violation: { code: MediaPolicyViolationCode } };

