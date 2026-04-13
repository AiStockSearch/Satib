import type { AppRestyleTheme } from '@/theme';
import type { HomeSectionItem } from '@/screens/Home/Home.types';
import type { ListingPromoPillIconKind } from '@/components/Molecules/ListingPromoPill/ListingPromoPill.types';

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
  const showBadge = Boolean(badgeText);
  const iconKind: ListingPromoPillIconKind = isUrgent ? 'lightning' : isTop ? 'crown' : 'none';

  const frameBorderColor = isAdHighlighted ? colors.promotionIconHighlight : colors.homeOfferGridImageBorder;
  const priceHighlightBgColor = isPriceHighlighted ? colors.promotionWashPrice : 'transparent';
  const badgeBgColor = isUrgent ? colors.avatarUploadOverlayCircleStroke : isTop ? colors.promotionWashTop : colors.homeOfferGridSurface;
  const badgeTextColor = isUrgent
    ? colors.promotionIconUrgent
    : isTop
      ? colors.promotionIconTop
      : colors.listingDetailsTextPrimary;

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

