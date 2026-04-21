import type { ListingWizardDraft } from '@/features/listing-wizard';
import type { CategoryAttrDto } from '@/api/categories/categoriesApi';
import type { PriceContactsWizardMode } from '../PriceContactsWizard/types';
import type { ListingDetailsUiCopy, ListingSellerModel } from '@/components/Organisms/ListingDetailsContent';
import type { ListingPreviewDetailsVm } from '@/screens/CreateListing/domain';

export type ListingPreviewWizardCopy = {
  titleLabel: string;
  categoryLabel: string;
  locationLabel: string;
  descriptionLabel: string;
  priceLabel: string;
  contactsLabel: string;
  contactNameLabel: string;
  contactEmailLabel: string;
  contactPhoneLabel: string;
  realtyHelpLabel: string;
};

export type ListingPreviewWizardChromeCopy = {
  questionTitle: string;
  existingChatSectionTitle: string;
  openExistingChatLabel: string;
  askReadOnlyHint: string;
  similarTitle: string;
};

export type ListingPreviewWizardUiState = {
  activeImageIndex: number;
  isDescriptionExpanded: boolean;
  isAllCharacteristicsExpanded: boolean;
  seller: ListingSellerModel;
  listingMetaLine: string;
};

export type ListingPreviewWizardHandlers = {
  onPressCall: () => void;
  onPressChat: () => void;
  onPressOpenMap: () => void;
  onPressSeller: () => void;
  onPressSellerReviews: () => void;
  onPressOpenExistingChat: () => void;
  onPressLeaveReview: () => void;
  onPressSimilarItem: (id: string) => void;
  onToggleDescription: () => void;
  onPressDescriptionImage: (uri: string) => void;
  onPressAllCharacteristics: () => void;
  onSubmitQuestion: (message: string) => void | Promise<void>;
  onActiveImageChange: (index: number) => void;
  onPressEditSeller: () => void;
  onPressEditCharacteristics: () => void;
  onPressEditDescription: () => void;
  onPressEditLocation: () => void;
};

export type ListingPreviewWizardProps = {
  draft: ListingWizardDraft;
  /** Режим вкладки цены/бесплатно/обмен (шаг 5) — влияет на превью цены. */
  priceContactsMode: PriceContactsWizardMode;
  schema: CategoryAttrDto[] | null;
  lang: string;
  yesLabel: string;
  noLabel: string;
  currencyCode: string;
  negotiableLabel: string;
  exchangeLabel: string;
  freeLabel: string;
  /** Префикс для отображаемой цены при сумме &gt; 0 (напр. «Цена от»). */
  priceFromPrefix: string;
  profileSellerName?: string;
  profileSellerAvatarUri?: string;
  profileSellerRatingText?: string;
  profileSellerReviewsText?: string;
  copy: ListingPreviewWizardCopy;
  onGoToStep?: (stepIndex: number) => void;
  testIDPrefix?: string;
};

export type ListingPreviewWizardViewProps = {
  testIDPrefix?: string;
  vm: ListingPreviewDetailsVm;
  listingDetailsUiCopy: ListingDetailsUiCopy;
  chromeCopy: ListingPreviewWizardChromeCopy;
  uiState: ListingPreviewWizardUiState;
  handlers: ListingPreviewWizardHandlers;
};

