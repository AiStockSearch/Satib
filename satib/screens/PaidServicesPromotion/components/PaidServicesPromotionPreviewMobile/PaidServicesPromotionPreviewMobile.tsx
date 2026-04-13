import { memo, useMemo } from 'react';
import { Image, View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { PaidServicesPromotionPreviewMockListing } from '@/screens/PaidServicesPromotion/domain/paidServicesPromotionPreviewMock';
import type { ListingPromotionPreviewVm } from '@/screens/PaidServicesPromotion/domain/paidServicesPromotionPreview.types';
import { useTheme, type AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';

import { MobileHeartOutlineGlyph } from './mobileHeartOutlineGlyph';
import { createPaidServicesPromotionPreviewMobileStyles } from './PaidServicesPromotionPreviewMobile.styles';

export type PaidServicesPromotionPreviewMobileProps = {
  vm: ListingPromotionPreviewVm;
  listing: Pick<PaidServicesPromotionPreviewMockListing, 'image' | 'title' | 'priceLabel'>;
  urgentBadgeLabel: string;
};

export const PaidServicesPromotionPreviewMobile = memo(function PaidServicesPromotionPreviewMobile({
  vm,
  listing,
  urgentBadgeLabel,
}: PaidServicesPromotionPreviewMobileProps) {
  const theme = useTheme<AppRestyleTheme>();
  const isEmphasized = vm.cardFrame === 'emphasized';

  const styles = useMemo(
    () =>
      createPaidServicesPromotionPreviewMobileStyles({
        cardBackgroundColor: theme.colors.backgroundSurface,
        cardBorderColor: isEmphasized
          ? theme.colors.highlightPrimary
          : theme.colors.borderSubtle,
        cardBorderWidth: isEmphasized ? s(2) : s(1),
        titleColor: isEmphasized ? theme.colors.highlightPrimary : theme.colors.foregroundRegular,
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

  const heartColor = theme.colors.foregroundRegular;

  return (
    <View style={styles.root} testID='paid-services-promotion-preview-mobile'>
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
      <View style={styles.body}>
        <View style={styles.priceRow}>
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
          <MobileHeartOutlineGlyph color={heartColor} />
        </View>
        <Typography weight='semibold' style={styles.title} numberOfLines={2}>
          {listing.title}
        </Typography>
      </View>
    </View>
  );
});
