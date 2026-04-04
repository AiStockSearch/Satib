import type { ReactElement } from 'react';
import type { ImageSourcePropType } from 'react-native';

export type ListingImageModel = {
  id: string;
  uri?: string;
  source?: ImageSourcePropType;
};

export type ListingCharacteristicModel = {
  id: string;
  label: string;
  value: string;
};

export type ListingSellerModel = {
  id: string;
  avatarUri?: { uri: string };
  name: string;
  ratingText: string;
  reviewsText: string;
  reviewsUrl?: string;
  lastSeenText: string;
  replySpeedText: string;
};

export type SimilarListingModel = {
  id: string;
  title: string;
  priceText: string;
  locationText: string;
  imageUri: string;
};

export type ListingMetaModel = {
  listingNumber: string;
  publishedAt: string;
  views: number;
};

/**
 * UI chrome для секций объявления (источник строк — Details.connected + Lingui, ADR A).
 * Организмы не вызывают useLingui для этих подписей.
 */
export type ListingDetailsUiCopy = {
  mainCallLabel: string;
  mainChatLabel: string;
  locationSectionTitle: string;
  locationAddressPlaceholder: string;
  locationHintNoAddressButCoords: string;
  locationHintDefault: string;
  locationOpenMap: string;
  locationMapUnavailable: string;
  descriptionSectionTitle: string;
  descriptionEmpty: string;
  descriptionExpand: string;
  descriptionCollapse: string;
  /** Кнопка закрытия полноэкранного просмотра картинки из описания. */
  descriptionImagePreviewCloseLabel: string;
  /** a11y: открыть превью вложенного в описание изображения. */
  descriptionImageOpenPreviewA11yLabel: string;
  characteristicsSectionTitle: string;
  characteristicsShowAll: string;
  characteristicsCollapse: string;
  sellerSectionTitle: string;
  sellerRatingMissing: string;
  sellerReviewsDefault: string;
  sellerLastSeenMissing: string;
  sellerReplyMissing: string;
  heroNoMedia: string;
  askInputPlaceholder: string;
  askReportLabel: string;
  similarEmptyMessage: string;
};

/** Опции отправки вопроса продавцу (экран Details). */
export type AskSellerSubmitOptions = {
  /** После успешной отправки сразу открыть чат (готовые фразы с чипов). */
  openChatAfterSend?: boolean;
};

export type ListingDetailsContentProps = {
  listingDetailsUiCopy: ListingDetailsUiCopy;
  statusTags: string[];
  title: string;
  priceText: string;
  /** Текст адреса с бэка; пустая строка → блок покажет плейсхолдер. */
  locationAddressLine: string;
  /** Есть валидные координаты для открытия карты. */
  hasListingCoordinates: boolean;
  onPressCall: () => void;
  onPressChat: () => void;
  onPressOpenMap: () => void;
  description: string;
  isDescriptionExpanded: boolean;
  onToggleDescription: () => void;
  onPressDescriptionImage: (uri: string) => void;
  characteristics: ListingCharacteristicModel[];
  isAllCharacteristicsExpanded: boolean;
  onPressAllCharacteristics: () => void;
  seller: ListingSellerModel;
  onPressSeller: () => void;
  onPressSellerReviews: () => void;
  questionTitle: string;
  quickQuestions: string[];
  onSubmitQuestion: (message: string, options?: AskSellerSubmitOptions) => void | Promise<void>;
  /** Готовая строка «№ … • дата • просмотры» из connected (Lingui + locale). */
  listingMetaLine: string;
  onPressReport: () => void;
  similarTitle: string;
  similarItems: SimilarListingModel[];
  onPressSimilarItem: (id: string) => void;
  images: ListingImageModel[];
  onActiveImageChange: (index: number) => void;
  activeImageIndex: number;
  footerComponent?: ReactElement;
};
