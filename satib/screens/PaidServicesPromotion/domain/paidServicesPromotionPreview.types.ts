import type { PromotionServiceFlags } from '@/screens/PaidServices/domain/promotionDraft';

export type { PromotionPreviewChannel } from '@/screens/PaidServices/domain/promotionDraft';

export type ListingPromotionPreviewPricePresentation = 'plain' | 'pill';

export type ListingPromotionPreviewCardFrame = 'default' | 'emphasized';

export type ListingPromotionPreviewVm = {
  showUrgentBadge: boolean;
  pricePresentation: ListingPromotionPreviewPricePresentation;
  cardFrame: ListingPromotionPreviewCardFrame;
};

export type BuildListingPromotionPreviewVmInput = {
  services: Pick<
    PromotionServiceFlags,
    'urgent' | 'priceHighlight' | 'colorHighlight'
  >;
};
