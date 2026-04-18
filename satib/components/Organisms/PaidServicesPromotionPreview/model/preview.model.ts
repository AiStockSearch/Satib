import type { ImageSourcePropType } from 'react-native';

import type { PromotionPreviewChannel } from '@/screens/PaidServices/domain/promotionDraft';
import { FALLBACK_IMAGE } from '@/constants/favorites';

export type PromotionPreviewMode = PromotionPreviewChannel;

export type ListingPromotionPreviewPricePresentation = 'plain' | 'pill';

export type ListingPromotionPreviewCardFrame = 'default' | 'emphasized';

export type ListingPromotionPreviewVm = {
  showUrgentBadge: boolean;
  pricePresentation: ListingPromotionPreviewPricePresentation;
  cardFrame: ListingPromotionPreviewCardFrame;
};

export type ListingPromotionPreviewListing = {
  image: ImageSourcePropType;
  title: string;
  priceLabel: string;
  reelsUsername: string;
  reelsDateLabel: string;
  reelsDescription: string;
  reelsLikeCount: number;
  reelsCommentCount: number;
};

export const PREVIEW_LISTING_MOCK: ListingPromotionPreviewListing = {
  image: FALLBACK_IMAGE,
  title: 'Монитор LG 24MK400H—24", Full HD, как новый',
  priceLabel: '278 878 сум',
  reelsUsername: '@yourname',
  reelsDateLabel: '8 января',
  reelsDescription: 'Монитор LG 24MK400H-B 24", Full HD, как новый',
  reelsLikeCount: 158,
  reelsCommentCount: 32,
};
