import type { ImageSourcePropType } from 'react-native';

export type PaidServicesPromotionPreviewMockListing = {
  image: ImageSourcePropType;
  title: string;
  priceLabel: string;
  reelsUsername: string;
  reelsDateLabel: string;
  reelsDescription: string;
  reelsLikeCount: number;
  reelsCommentCount: number;
};

export const PAID_SERVICES_PROMOTION_PREVIEW_MOCK_LISTING: PaidServicesPromotionPreviewMockListing =
  {
    image: require('@/assets/images/values/image-1.png'),
    title: 'Монитор LG 24MK400H—24", Full HD, как новый',
    priceLabel: '278 878 сум',
    reelsUsername: '@yourname',
    reelsDateLabel: '8 января',
    reelsDescription: 'Монитор LG 24MK400H-B 24", Full HD, как новый',
    reelsLikeCount: 158,
    reelsCommentCount: 32,
  };
