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

export type AdLocationSnapshotDto = {
  latitude: number;
  longitude: number;
  addressLabel: string;
  countryCode?: string;
  districtName?: string;
  cityName?: string;
  street?: string;
  houseNumber?: string;
  postalCode?: string;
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
  /** Часто лист / выбранная категория; у части ответов сюда кладут только родителя. */
  categoryId?: string | null;
  /** Явный лист, если бэк отдаёт отдельно от `category_id` (snake: `subcategory_id`). */
  subcategoryId?: string | null;
  /** Цепочка id от корня к листу, если бэк отдаёт (`category_path`, `category_ids`). */
  categoryIdTrail?: string[];
  /** Human-readable category label when path is unknown client-side. */
  category?: string | null;
  description?: string | null;
  attributes?: Record<string, unknown> | null;
  isFree?: boolean;
  isExchange?: boolean;
  isNegotiable?: boolean;
  /** Закреп в ленте (часто дублирует paidStatus с кодом PINNED). */
  isPinned?: boolean;

  // Location-ish fields (schema is richer, but для UI нам нужны только строки).
  addressRaw?: string;
  address?: string;
  /** Район / микрорайон (часто вместе с `city_name` для подписи «Город, район»). */
  district_name?: string;
  /** Однострочная локация с бэка, если отдают готовую строку. */
  location_line?: string;
  city_name?: string;
  region_name?: string;
  region?: string;
  latitude?: number;
  longitude?: number;
  locationSnapshot?: AdLocationSnapshotDto;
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

export type SearchMapParams = {
  ne_lat: number;
  ne_lng: number;
  sw_lat: number;
  sw_lng: number;
  categoryId?: string;
  subcategorySlug?: string;
};

export type SearchMapPointParams = {
  lat: number;
  lng: number;
  categoryId?: string;
  subcategorySlug?: string;
};

export type MapMarkerDto = {
  id?: string;
  listingId?: string;
  lat?: number | string;
  lng?: number | string;
  latitude?: number | string;
  longitude?: number | string;
  price?: number | string | { amount?: number | string; display?: { amount?: number | string; currency?: string } };
  currency?: string;
  priceLabel?: string;
  categorySlug?: string;
  category_slug?: string;
  subcategorySlug?: string;
  subcategory_slug?: string;
  isFavorite?: boolean;
  is_favorite?: boolean;
  title?: string;
};

export type MapMarker = {
  listingId: string;
  latitude: number;
  longitude: number;
  price: number | null;
  currency: string | null;
  priceLabel: string | null;
  categorySlug: string | null;
  subcategorySlug: string | null;
  isFavorite: boolean;
  title: string | null;
};

export type MapPointDto = {
  id?: string;
  listingId?: string;
  lat?: number | string;
  lng?: number | string;
  latitude?: number | string;
  longitude?: number | string;
  title?: string;
  price?: number | string | { amount?: number | string; display?: { amount?: number | string; currency?: string } };
  currency?: string;
  priceLabel?: string;
  categorySlug?: string;
  category_slug?: string;
  subcategorySlug?: string;
  subcategory_slug?: string;
  isFavorite?: boolean;
  is_favorite?: boolean;
};

export type MapPoint = {
  listingId: string;
  latitude: number | null;
  longitude: number | null;
  title: string | null;
  price: number | null;
  currency: string | null;
  priceLabel: string | null;
  categorySlug: string | null;
  subcategorySlug: string | null;
  isFavorite: boolean;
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
  /** Для ответа INTERNAL (`PROCESSING_FROM_BALANCE` и т.п.) — id заказа оплаты. */
  orderId?: string;
};

/** Элемент тела `POST /ads/promote/group` (swagger `GroupPromoteItemDto`). */
export type GroupPromoteItemDto = {
  adId: string;
  services: SelectedTariffDto[];
};

/** Тело `POST /ads/promote/group` (swagger `PromoteGroupDto`). */
export type PromoteGroupDto = {
  items: GroupPromoteItemDto[];
  method: PromoteAdMethodDto;
  idempotencyKey: string;
  preferredCurrency: AdsCurrencyDto;
};

/** Ответ группового продвижения: редирект на провайдера или статус списания с баланса. */
export type PromoteGroupResponseDto =
  | { redirectUrl: string; groupOrderId: string }
  | { status: string; groupOrderId: string };

export type BumpFreeResponseDto = {
  id?: string;
  autoBump?: boolean;
  status?: AdsServiceAdStatus | string;
};

export type ArchiveAdResponseDto = {
  status?: AdsServiceAdStatus | string;
};

// ===== Create / Resolve (submit) =====

export type AdsMarketDto = 'uz' | 'kz' | 'tj';

export type AdsRegionDto =
  | 'TASHKENT'
  | 'TASHKENT_REGION'
  | 'SAMARKAND'
  | 'BUKHARA'
  | 'NAMANGAN'
  | 'FERGANA'
  | 'ANDIJAN'
  | 'URGENCH'
  | 'NUKUS'
  | 'KHOREZM'
  | 'KARAKALPAKSTAN'
  | 'JIZZAKH'
  | 'SYRDARYA'
  | 'SURXONDARYO'
  | 'QASHQADARYO'
  | 'NAVOIY';

export type AdsCurrencyDto = 'UZS' | 'USD' | 'KZT' | 'TJS' | 'som' | 'tenge' | 'somoni';

export type LocationInputDto = {
  /** OpenAPI: код региона из `/location/regions` */
  region_code: string;
  /** OpenAPI: код страны (enum: UZ|TJ|RU|KZ) */
  countryCode: 'UZ' | 'TJ' | 'RU' | 'KZ';
  region_name?: string;
  city_name: string;
  lat?: number;
  lng?: number;
  /** legacy */
  latitude?: number;
  longitude?: number;
  address: string;
  address_raw?: string;
  geocode_precision?: 'rooftop' | 'entrance' | 'house' | 'street' | 'district' | 'locality' | 'country' | 'unknown';
  geocode_confidence?: number;
  manual_coord?: boolean;
  provider?: string;
  building_id?: string;
  district_name?: string;
  street?: string;
  house_number?: string;
  postal_code?: string;
};

export type CreateAdDto = {
  title: string;
  description: string;
  categoryId: string;
  price?: number;
  priceCurrency?: AdsCurrencyDto;
  region?: AdsRegionDto;
  market?: AdsMarketDto;
  isFree?: boolean;
  isExchange?: boolean;
  isNegotiable?: boolean;
  autoBump?: boolean;
  attributes?: Record<string, unknown>;
  manual_coord?: boolean;
  location: LocationInputDto;
  idempotencyKey?: string;
  /** legacy контакты (в v1 не используем) */
  name?: string;
  surname?: string;
};

/**
 * PATCH `/ads/{id}` — частичное обновление (swagger `UpdateAdDto`).
 * Поля дублируют create там, где применимо; клиент отправляет полный снимок полей, как при create.
 */
export type UpdateAdDto = Partial<{
  title: string;
  description: string;
  categoryId: string;
  price: number;
  priceCurrency: AdsCurrencyDto;
  region: AdsRegionDto;
  market: AdsMarketDto;
  isFree: boolean;
  isExchange: boolean;
  isNegotiable: boolean;
  autoBump: boolean;
  attributes: Record<string, unknown>;
  manual_coord: boolean;
  location: LocationInputDto;
  /** Порядок существующих фото по server id (после загрузки новых — их id из upload). */
  photoOrder: string[];
}>;

export type ResolveLocationResponseDto = {
  country_code?: string | null;
  region_code?: string | null;
  region_name_ru?: string | null;
  region_name_uz?: string | null;
  region_name_tj?: string | null;
};

// ===== Location / regions (GET /ads/regions, GET /ads/regions/tree) =====

/** Элемент плоского списка `GET /ads/regions` (Swagger `RegionsItem`). */
export type AdsRegionsListItemDto = {
  country_code: string;
  /** Slug региона для `region` в `/search/ads` и форм. */
  code: string;
  name_ru: string;
  name_uz: string;
  name_tj: string;
};

/** Дочерний узел (город/район) в `GET /ads/regions/tree` (Swagger `RegionChildDto`). */
export type AdsRegionsTreeChildDto = {
  code: string;
  name_ru: string;
  name_uz: string;
  name_tj: string;
};

/** Узел дерева `GET /ads/regions/tree` (Swagger `RegionTreeItemDto`). */
export type AdsRegionsTreeItemDto = {
  country_code: string;
  code: string;
  name_ru: string;
  name_uz: string;
  name_tj: string;
  children: AdsRegionsTreeChildDto[];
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

