import type { UseMutationResult, UseQueryResult } from '@tanstack/react-query';

import type { AdDetailsResponseDto } from '@/api/ads';
import type { CheckFavoriteResponseDto } from '@/api/ads/favoritesApi';
import type { ReviewReportPayload, ReviewReportReasonItem } from '@/components/Modal';
import type {
  AskSellerSubmitOptions,
  ListingCharacteristicModel,
  ListingDetailsAskExistingChatPreview,
  ListingDetailsUiCopy,
  ListingImageModel,
  ListingMetaModel,
  ListingSellerModel,
  SimilarListingModel,
} from '@/components/Organisms/ListingDetailsContent';
import type { ScreenOverlayCopy, ScreenOverlayMode } from '@/components/Organisms/ScreenOverlayState/wrapper/WrapperOverlayScreenState';

export type { AskSellerSubmitOptions };

/** Overlay mode before mapping to `ScreenOverlayMode` in connected (`buildDetailsOverlayMode`). */
export type DetailsScreenOverlayMode = 'none' | 'empty' | 'initialLoading';

/** Chrome copy for Details header a11y + ListingDetailsContent section titles (from connected, Lingui). */
export type DetailsListingChromeCopy = {
  shareAccessibilityLabel: string;
  addFavoriteAccessibilityLabel: string;
  removeFavoriteAccessibilityLabel: string;
  questionTitle: string;
  existingChatSectionTitle: string;
  openExistingChatLabel: string;
  similarTitle: string;
};

export type DetailsViewModel = {
  id: string;
  title: string;
  priceText: string;
  statusTags: string[];
  locationTitle: string;
  locationSubtitle: string;
  latitude: number;
  longitude: number;
  description: string;
  characteristics: ListingCharacteristicModel[];
  seller: ListingSellerModel;
  quickQuestions: string[];
  listingMeta: ListingMetaModel;
  similarItems: SimilarListingModel[];
  images: ListingImageModel[];
};

/** Full Lingui copy bundle for Details connected + hooks (see `useDetailsCustomText`). */
export type DetailsCustomTextResult = {
  detailsOverlayCopy: ScreenOverlayCopy;
  listingChrome: DetailsListingChromeCopy;
  listingDetailsUiCopy: ListingDetailsUiCopy;
  listingReportReasons: ReviewReportReasonItem[];
  hooksCopy: {
    errorTitle: string;
    favoriteToggleError: string;
    sellerProfileStubTitle: string;
    sellerProfileStubMessage: string;
    askSeller: {
      fallbackSendError: string;
      missingChatId: string;
      badRequest400: string;
      forbidden403: string;
      blockedSendTitle: string;
      blockedSendDescription: string;
      blockedSendPrimaryLabel: string;
      blockedSendSecondaryLabel: string;
      blockedSendNoChatSecondaryLabel: string;
    };
    reportComplaint: {
      fallbackSubmitError: string;
      successDescription: string;
    };
    listingHandlers: {
      phoneUnavailableTitle: string;
      phoneUnavailableMessage: string;
      chatOpenErrorMessage: string;
      chatMissingIdMessage: string;
      mapUnavailableTitle: string;
      mapUnavailableMessage: string;
    };
    sellerReviewsForms: {
      zero: string;
      one: string;
      few: string;
      many: string;
    };
  };
};

/** Строка превью чата в блоке «Переписка с продавцом». */
export type DetailsChatPreviewLine = {
  id: string;
  text: string;
  timeText: string;
  isMine: boolean;
  outgoingReadByPeer: boolean;
  incomingUnreadForMe: boolean;
};

export type UseDetailsReportComplaintFlowCopy = {
  fallbackError: string;
  noReasonsError: string;
  reasonsHeaderPrefix: string;
};

export type UseDetailsReportComplaintFlowResult = {
  listingReportReasons: ReviewReportReasonItem[];
  state: {
    reportModalVisible: boolean;
    reportFormVisible: boolean;
    reportSuccessVisible: boolean;
    reportErrorVisible: boolean;
    reportErrorMessage: string;
    reportReasonIds: string[];
    reportComment: string;
  };
  actions: {
    setReportModalVisible: (v: boolean) => void;
    setReportFormVisible: (v: boolean) => void;
    setReportSuccessVisible: (v: boolean) => void;
    setReportErrorVisible: (v: boolean) => void;
    setReportErrorMessage: (v: string) => void;
    setReportReasonIds: (v: string[]) => void;
    setReportComment: (v: string) => void;
    onPressReport: () => void;
    queueNextModal: (openNext: () => void) => void;
  };
  reportComplaintMutation: UseMutationResult<unknown, unknown, ReviewReportPayload, unknown>;
};

/** Return contract for `useDetailsScreenData` (queries + view models + favorite actions). */
export type UseDetailsScreenDataResult = {
  detailsQuery: UseQueryResult<AdDetailsResponseDto, Error>;
  favoriteQuery: UseQueryResult<CheckFavoriteResponseDto, Error>;
  vm: DetailsViewModel;
  vmForView: DetailsViewModel;
  canLoadMoreSimilar: boolean;
  isLoadingMoreSimilar: boolean;
  onLoadMoreSimilar: () => void;
  isFavorite: boolean;
  onPressFavorite: () => void;
};

export type DetailsViewProps = {
  hideGuestRestrictedActions?: boolean;
  isFavorite: boolean;
  vm: DetailsViewModel;
  sellerPhone?:string;
  listingChrome: DetailsListingChromeCopy;
  listingDetailsUiCopy: ListingDetailsUiCopy;
  listingMetaLine: string;
  detailsOverlayMode: ScreenOverlayMode;
  detailsOverlayCopy: ScreenOverlayCopy;
  onDetailsOverlayRetry: () => void;
  locationAddressLine: string;
  hasListingCoordinates: boolean;
  activeImageIndex: number;
  isDescriptionExpanded: boolean;
  isAllCharacteristicsExpanded: boolean;
  onPressBack: () => void;
  onPressShare: () => void;
  onPressFavorite: () => void;
  onPressCall: () => void;
  onPressChat: () => void;
  onPressOpenMap: () => void;
  onPressSeller: () => void;
  onPressSellerReviews: () => void;
  onToggleDescription: () => void;
  descriptionImagePreviewUri: string | null;
  onCloseDescriptionImagePreview: () => void;
  onPressDescriptionImage: (uri: string) => void;
  onPressHeroImage?: (index: number) => void;
  isHeroGalleryVisible?: boolean;
  heroGalleryStartIndex?: number;
  onCloseHeroGallery?: () => void;
  onPressAllCharacteristics: () => void;
  onPressLeaveReview: () => void;
  onPressSimilarItem: (id: string) => void;
  onToggleSimilarFavorite?: (id: string) => void;
  canLoadMoreSimilar?: boolean;
  isLoadingMoreSimilar?: boolean;
  onLoadMoreSimilar?: () => void;
  onSubmitQuestion: (message: string, options?: AskSellerSubmitOptions) => void | Promise<void>;
  onActiveImageChange: (index: number) => void;
  existingChatPreview: ListingDetailsAskExistingChatPreview | null;
  onPressOpenExistingChat: () => void;
};
