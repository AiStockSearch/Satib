import type { ModalIconName } from '@/components/Modal/assets';

import type { PromotionServiceKey } from '@/screens/PaidServicesPromotion/types';

/** Иконки из `getModalIcon` (в т.ч. Figma-глифы продвижения); единый вид iOS/Android. */
export const PAID_SERVICES_PROMOTION_ROW_MODAL_ICON: Record<PromotionServiceKey, ModalIconName> = {
  top: 'chart.bar.fill',
  priceHighlight: 'promotionPriceGlyph',
  colorHighlight: 'promotionColorGlyph',
  urgent: 'promotionUrgentGlyph',
  reels: 'promotionReelsGlyph',
  autoRenew: 'promotionAutorenewGlyph',
};

export type PromotionWashColorKey =
  | 'promotionWashTop'
  | 'promotionWashPrice'
  | 'promotionWashColor'
  | 'promotionWashUrgent'
  | 'promotionWashReels'
  | 'promotionWashAutorenew';

export const PAID_SERVICES_PROMOTION_ROW_WASH: Record<PromotionServiceKey, PromotionWashColorKey> = {
  top: 'promotionWashTop',
  priceHighlight: 'promotionWashPrice',
  colorHighlight: 'promotionWashColor',
  urgent: 'promotionWashUrgent',
  reels: 'promotionWashReels',
  autoRenew: 'promotionWashAutorenew',
};

export const PAID_SERVICES_PROMOTION_ROW_ICON_TINT: Record<
  PromotionServiceKey,
  | 'promotionIconTop'
  | 'promotionIconPrice'
  | 'promotionIconHighlight'
  | 'promotionIconUrgent'
  | 'promotionIconReels'
  | 'promotionIconAutorenew'
> = {
  top: 'promotionIconTop',
  priceHighlight: 'promotionIconPrice',
  colorHighlight: 'promotionIconHighlight',
  urgent: 'promotionIconUrgent',
  reels: 'promotionIconReels',
  autoRenew: 'promotionIconAutorenew',
};
