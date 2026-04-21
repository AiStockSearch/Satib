import type { AppRestyleTheme } from '@/theme';
import type { HomeSectionItem } from '@/screens/Home/Home.types';
import type { ListingPromoPillIconKind } from '@/components/Molecules/ListingPromoPill';
import { colors as colorsConstants } from '@/constants/Colors';

export type HomeOfferCardGridPromotionVm = {
  promotionCodes: string[];
  isUrgent: boolean;
  isTop: boolean;
  isPriceHighlighted: boolean;
  isAdHighlighted: boolean;
  badgeText: string;
  showBadge: boolean;
  iconKind: ListingPromoPillIconKind;
  frameBorderColor: string;
  badgeBgColor: string;
  badgeTextColor: string;
  priceHighlightBgColor: string;
};

export function deriveHomeOfferCardGridPromotionVm(
  item: Pick<HomeSectionItem, 'badge' | 'promotionCodes'>,
  colors: AppRestyleTheme['colors']
): HomeOfferCardGridPromotionVm {
  const promotionCodes = Array.from(
    new Set((item.promotionCodes ?? []).map((x) => String(x).trim()).filter(Boolean))
  );
  const codeSet = new Set(promotionCodes);

  const upperCodes = new Set([...codeSet].map((c) => c.toUpperCase()));
  const isUrgent = upperCodes.has('URGENT');
  const isPriceHighlighted = upperCodes.has('PRICE_HIGHLIGHT');
  const isAdHighlighted = upperCodes.has('AD_HIGHLIGHT');
  const isTop = upperCodes.has('TOP') || upperCodes.has('PINNED');

  // i18n boundary: badge text must be prepared upstream (e.g. in mapper via Lingui copy).
  const badgeText = item.badge?.trim() ? item.badge.trim() : '';
  const hideTopBadgeForTopPromotion = isTop && !isUrgent;
  const showBadge = Boolean(badgeText) && !hideTopBadgeForTopPromotion;
  const iconKind: ListingPromoPillIconKind = isUrgent ? 'lightning' : isTop ? 'crown' : 'none';

  const frameBorderColor = isAdHighlighted ? colorsConstants.external.text : colorsConstants.footerLink.background;
  const priceHighlightBgColor = isPriceHighlighted ? colors.promotionWashPrice : 'transparent';
  const badgeBgColor = isUrgent ? colorsConstants.footerLink.background : isTop ? colorsConstants.footerLink.background : colorsConstants.footerLink.background;
  const badgeTextColor = isUrgent
    ? colorsConstants.mainColor.text
    : isTop
      ? colorsConstants.mainColor.text
      : colorsConstants.mainColor.text;

  return {
    promotionCodes,
    isUrgent,
    isTop,
    isPriceHighlighted,
    isAdHighlighted,
    badgeText,
    showBadge,
    iconKind,
    frameBorderColor,
    badgeBgColor,
    badgeTextColor,
    priceHighlightBgColor,
  };
}

