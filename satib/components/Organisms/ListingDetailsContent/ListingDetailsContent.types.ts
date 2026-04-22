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
  /** Локальное избранное (Famous); для похожих подмешивается в connected. */
  isFavorite: boolean;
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
  editSectionLabel: string;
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
  askLeaveReviewLabel: string;
  /** Текст, если чат по объявлению есть, но история пуста. */
  askExistingChatEmptyPreview: string;
  /** Подпись рядом со своим пузырьком в превью чата. */
  askChatYouShortLabel: string;
  askChatSellerShortLabel: string;
  askChatBuyerShortLabel: string;
  askChatOutgoingReadStatus: string;
  askChatOutgoingSentStatus: string;
  askChatIncomingUnreadStatus: string;
  askChatIncomingReadStatus: string;
  similarEmptyMessage: string;
  similarLoadMoreLabel: string;
};

/** Опции отправки вопроса продавцу (экран Details). Сейчас не используются — чат открывается сразу после успешной отправки. */
export type AskSellerSubmitOptions = {
  openChatAfterSend?: boolean;
};

/** Подписи для превью чата в секции «переписка» (Lingui из Details.connected). */
export type ListingAskChatPreviewLabels = {
  youShortLabel: string;
  sellerShortLabel: string;
  buyerShortLabel: string;
  outgoingReadStatus: string;
  outgoingSentStatus: string;
  incomingUnreadStatus: string;
  incomingReadStatus: string;
};

export type ListingDetailsAskChatPreviewLine = {
  id: string;
  text: string;
  timeText: string;
  /** Сообщение текущего пользователя (покупатель или продавец — справа). */
  isMine: boolean;
  /** Исходящее: прочитано собеседником. */
  outgoingReadByPeer: boolean;
  /** Входящее: вы ещё не дочитали переписку до этого сообщения. */
  incomingUnreadForMe: boolean;
};

/** Есть чат по объявлению — вместо поля ввода показываем превью и переход в диалог. */
export type ListingDetailsAskExistingChatPreview = {
  chatId: string;
  /** Текущий пользователь в этом чате — продавец (роль собеседника в подписи — покупатель). */
  viewerIsSeller: boolean;
  lines: ListingDetailsAskChatPreviewLine[];
  /** История ещё грузится и нет fallback-текста из списка чатов */
  isLoading?: boolean;
};

export type ListingDetailsContentProps = {
  /** Вариант рендера: details (по умолчанию) или preview-edit (скрывает интерактив в отдельных секциях). */
  mode?: 'details' | 'previewEdit';
  listingDetailsUiCopy: ListingDetailsUiCopy;
  statusTags: string[];
  title: string;
  priceText: string;
  /** Текст адреса с бэка; пустая строка → блок покажет плейсхолдер. */
  locationAddressLine: string;
  /** Есть валидные координаты для открытия карты. */
  hasListingCoordinates: boolean;
  onPressCall: () => void;
  sellerPhone:string|undefined;
  onPressChat: () => void;
  showChatAction?: boolean;
  onPressOpenMap: () => void;
  onPressEditLocation?: () => void;
  description: string;
  isDescriptionExpanded: boolean;
  onToggleDescription: () => void;
  onPressDescriptionImage: (uri: string) => void;
  onPressHeroImage?: (index: number) => void;
  onPressEditDescription?: () => void;
  characteristics: ListingCharacteristicModel[];
  isAllCharacteristicsExpanded: boolean;
  onPressAllCharacteristics: () => void;
  onPressEditCharacteristics?: () => void;
  seller: ListingSellerModel;
  onPressSeller: () => void;
  onPressSellerReviews: () => void;
  onPressEditSeller?: () => void;
  questionTitle: string;
  /** Заголовок секции, когда чат по объявлению уже есть (превью переписки). */
  existingChatSectionTitle: string;
  /** Подпись кнопки перехода в существующий чат. */
  openExistingChatLabel: string;
  /** null — режим «Спросите у продавца» (инпут + чипы). */
  existingChatPreview: ListingDetailsAskExistingChatPreview | null;
  onPressOpenExistingChat: () => void;
  quickQuestions: string[];
  onSubmitQuestion: (message: string, options?: AskSellerSubmitOptions) => void | Promise<void>;
  showAskSection?: boolean;
  /** Готовая строка «№ … • дата • просмотры» из connected (Lingui + locale). */
  listingMetaLine: string;
  onPressLeaveReview: () => void;
  /** Текстовый хинт для read-only предпросмотра в секции «Спросите у продавца» */
  askReadOnlyHint?: string;
  similarTitle: string;
  similarItems: SimilarListingModel[];
  onPressSimilarItem: (id: string) => void;
  /** Тап по сердцу на карточке похожего; без пропа кнопка избранного не показывается. */
  onToggleSimilarFavorite?: (id: string) => void;
  similarFavoriteAddA11yLabel?: string;
  similarFavoriteRemoveA11yLabel?: string;
  canLoadMoreSimilar?: boolean;
  isLoadingMoreSimilar?: boolean;
  onLoadMoreSimilar?: () => void;
  /** Если true — карточки похожих только для просмотра (без тапа) */
  similarReadOnly?: boolean;
  images: ListingImageModel[];
  onActiveImageChange: (index: number) => void;
  activeImageIndex: number;
  footerComponent?: ReactElement;
};
