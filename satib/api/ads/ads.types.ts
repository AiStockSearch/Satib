export type AdPhotoDto = {
  id: string;
  position: number;
  url: string;
};

export type AdsServiceAdStatus =
  | 'DRAFT'
  | 'PENDING_MODERATION'
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'REJECTED'
  | 'BLOCKED';

export type AdPaidStatusDto = {
  id: string;
  code: string;
  activeFrom: string;
  activeUntil: string;
  autoRenew: boolean;
  status: string;
  lastTickAt?: string | null;
};

export type AdListItemDto = {
  id: string;
  title?: string | null;
  status: AdsServiceAdStatus | string;
  autoBump?: boolean;
  paidStatus: AdPaidStatusDto[];
  previewUrl?: string | null;
  views?: number;
  price?: number;
  currency?: string;
  createdAt?: string;
  photos?: AdPhotoDto[];

  // Location-ish fields (schema is richer, but для UI нам нужны только строки).
  addressRaw?: string;
  address?: string;
  city_name?: string;
  region_name?: string;
  region?: string;
  latitude?: number;
  longitude?: number;
};

export type AdListResponseDto = {
  data: AdListItemDto[];
  page: number;
  perPage: number;
  total: number;
};

export type AdsCursorPaginationResponseDto = {
  data: AdListItemDto[];
  nextCursor?: string | null;
  hasMore?: boolean;
};

export type PromoteAdMethodDto = 'INTERNAL' | 'CLICK' | 'PAYME';

export type PromoteAdServiceCodeDto =
  | 'TOP'
  | 'PRICE_HIGHLIGHT'
  | 'AD_HIGHLIGHT'
  | 'URGENT'
  | 'AUTO_RENEW'
  | (string & {});

export type SelectedTariffDto = {
  code: PromoteAdServiceCodeDto;
  durationDays: number;
};

export type DirectPromoteAdDto = {
  method: PromoteAdMethodDto;
  services: SelectedTariffDto[];
  idempotencyKey: string;
  preferredCurrency?: string | null;
};

export type PromoteAdResponseDto = {
  redirectUrl?: string;
  status?: string;
};

export type BumpFreeResponseDto = {
  id?: string;
  autoBump?: boolean;
  status?: AdsServiceAdStatus | string;
};

export type ArchiveAdResponseDto = {
  status?: AdsServiceAdStatus | string;
};

// ===== Details (витрина) =====
export type AdDetailsCharacteristicDto = {
  id: string;
  label: string;
  value: string;
};

export type AdDetailsSellerDto = {
  id: string;
  name: string;
  avatarUrl?: string | null;
  ratingText: string;
  reviewsText: string;
  reviewsUrl?: string | null;
  lastSeenText: string;
  replySpeedText: string;
  phone?: string | null;
};

export type AdDetailsListingMetaDto = {
  listingNumber: string;
  publishedAt: string;
  views: number;
};

export type AdDetailsSimilarItemDto = {
  id: string;
  title: string;
  priceText: string;
  locationText: string;
  imageUri: string;
};

export type AdDetailsImageDto = {
  id: string;
  uri: string;
};

export type AdDetailsResponseDto = {
  id: string;
  title: string;
  priceText: string;
  statusTags: string[];
  locationTitle: string;
  locationSubtitle: string;
  latitude: number;
  longitude: number;
  description: string;
  characteristics: AdDetailsCharacteristicDto[];
  seller: AdDetailsSellerDto;
  quickQuestions: string[];
  listingMeta: AdDetailsListingMetaDto;
  similarItems: AdDetailsSimilarItemDto[];
  images: AdDetailsImageDto[];
  isFavorite: boolean;
};

