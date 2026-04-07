import type { LocalMediaItemId } from '@/features/listing-wizard';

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

export type BuildCreateListingPayloadResult =
  | { ok: true; payload: CreateListingPayload }
  | { ok: false; reason: 'missing_uploaded_refs'; missingIds: LocalMediaItemId[] };

