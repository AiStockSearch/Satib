import type {
  AskSellerSubmitOptions,
  ListingCharacteristicModel,
  ListingImageModel,
  ListingMetaModel,
  ListingSellerModel,
  SimilarListingModel,
} from '@/components/Organisms/ListingDetailsContent';

export type { AskSellerSubmitOptions };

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
  onPressAllCharacteristics: () => void;
  onPressReport: () => void;
  onPressSimilarItem: (id: string) => void;
  onSubmitQuestion: (message: string, options?: AskSellerSubmitOptions) => void | Promise<void>;
  onActiveImageChange: (index: number) => void;
};
