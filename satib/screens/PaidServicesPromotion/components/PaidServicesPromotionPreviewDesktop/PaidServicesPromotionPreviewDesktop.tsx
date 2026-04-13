import { memo, useMemo } from 'react';
import { Image, View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { PaidServicesPromotionPreviewMockListing } from '@/screens/PaidServicesPromotion/domain/paidServicesPromotionPreviewMock';
import type { ListingPromotionPreviewVm } from '@/screens/PaidServicesPromotion/domain/paidServicesPromotionPreview.types';
import { useTheme, type AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';

import { createPaidServicesPromotionPreviewDesktopStyles } from './PaidServicesPromotionPreviewDesktop.styles';

export type PaidServicesPromotionPreviewDesktopProps = {
  vm: ListingPromotionPreviewVm;
  listing: Pick<PaidServicesPromotionPreviewMockListing, 'image' | 'title' | 'priceLabel'>;
  urgentBadgeLabel: string;
};

export const PaidServicesPromotionPreviewDesktop = memo(function PaidServicesPromotionPreviewDesktop({
  vm,
  listing,
  urgentBadgeLabel,
}: PaidServicesPromotionPreviewDesktopProps) {
  const theme = useTheme<AppRestyleTheme>();
  const isEmphasized = vm.cardFrame === 'emphasized';

  const styles = useMemo(
    () =>
      createPaidServicesPromotionPreviewDesktopStyles({
        cardBackgroundColor: theme.colors.backgroundSurface,
        cardBorderColor: isEmphasized
          ? theme.colors.highlightPrimary
          : theme.colors.borderSubtle,
        cardBorderWidth: isEmphasized ? s(2) : s(1),
        titleColor: isEmphasized ? theme.colors.highlightPrimary : theme.colors.foregroundRegular,
        placeholderBarColor: theme.colors.listingDetailsTagPillBg,
        pillBackgroundColor: theme.colors.homeOfferGridSurface,
        pillTextColor: theme.colors.homeOfferGridPricePillInk,
        plainPriceColor: theme.colors.foregroundRegular,
        urgentBadgeBg: theme.colors.promotionWashUrgent,
        urgentBadgeText: theme.colors.foregroundRegular,
        imagePlaceholderBg: theme.colors.homeOfferGridImagePlaceholderBg,
        imageBorderColor: theme.colors.homeOfferGridImageBorder,
      }),
    [isEmphasized, theme.colors],
  );

  return (
    <View style={styles.root} testID='paid-services-promotion-preview-desktop'>
      <View style={styles.imageWrap}>
        <Image source={listing.image} style={styles.image} resizeMode='cover' />
        {vm.showUrgentBadge ? (
          <View style={styles.urgentBadge}>
            <Typography weight='semibold' style={styles.urgentBadgeText} numberOfLines={1}>
              {urgentBadgeLabel}
            </Typography>
          </View>
        ) : null}
      </View>
      <View style={styles.col}>
        <Typography weight='semibold' style={styles.title} numberOfLines={2}>
          {listing.title}
        </Typography>
        {vm.pricePresentation === 'pill' ? (
          <View style={styles.pricePill}>
            <Typography weight='semibold' style={styles.pricePillText} numberOfLines={1}>
              {listing.priceLabel}
            </Typography>
          </View>
        ) : (
          <Typography weight='semibold' style={styles.pricePlain} numberOfLines={1}>
            {listing.priceLabel}
          </Typography>
        )}
        <View style={styles.bar} />
        <View style={[styles.bar, styles.barMid]} />
        <View style={[styles.bar, styles.barShort]} />
      </View>
    </View>
  );
});
