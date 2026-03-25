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

export type ListingDetailsContentProps = {
  statusTags: string[];
  title: string;
  priceText: string;
  locationTitle: string;
  onPressCall: () => void;
  onPressChat: () => void;
  onPressOpenMap: () => void;
  description: string;
  isDescriptionExpanded: boolean;
  onToggleDescription: () => void;
  characteristics: ListingCharacteristicModel[];
  isAllCharacteristicsExpanded: boolean;
  onPressAllCharacteristics: () => void;
  seller: ListingSellerModel;
  onPressSeller: () => void;
  onPressSellerReviews: () => void;
  questionTitle: string;
  quickQuestions: string[];
  onSubmitQuestion: (message: string) => void;
  listingMeta: ListingMetaModel;
  onPressReport: () => void;
  similarTitle: string;
  similarItems: SimilarListingModel[];
  onPressSimilarItem: (id: string) => void;
  images: ListingImageModel[];
  onActiveImageChange: (index: number) => void;
  activeImageIndex: number;
  footerComponent?: ReactElement;
};
