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
import type { ScreenOverlayCopy, ScreenOverlayMode } from '@/components/Organisms/ScreenOverlayState';

export type { AskSellerSubmitOptions };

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

export type DetailsViewProps = {
  isFavorite: boolean;
  vm: DetailsViewModel;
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
  onPressAllCharacteristics: () => void;
  onPressLeaveReview: () => void;
  onPressSimilarItem: (id: string) => void;
  onSubmitQuestion: (message: string, options?: AskSellerSubmitOptions) => void | Promise<void>;
  onActiveImageChange: (index: number) => void;
  existingChatPreview: ListingDetailsAskExistingChatPreview | null;
  onPressOpenExistingChat: () => void;
};
