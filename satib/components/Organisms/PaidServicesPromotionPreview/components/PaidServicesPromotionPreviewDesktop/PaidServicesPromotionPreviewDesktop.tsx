import { memo, useMemo } from 'react';
import { Image, View } from 'react-native';
import { FALLBACK_IMAGE } from '@/constants/favorites';
import { Typography } from '@/components/Typography';
import { useTheme, type AppRestyleTheme } from '@/theme';
import { s } from '@/utils/scale';
import type { ListingPromotionPreviewListing, ListingPromotionPreviewVm } from '../../model/preview.model';
import { SvgXml } from 'react-native-svg';
import { usePaidServicesPromoBannerLayout } from '@/components/Molecules/PaidServicesPromoBanner';
import { createPaidServicesPromotionPreviewDesktopStyles } from './PaidServicesPromotionPreviewDesktop.styles';
export type PaidServicesPromotionPreviewDesktopProps = {
  vm: ListingPromotionPreviewVm;
  listing: Pick<ListingPromotionPreviewListing, 'image' | 'title' | 'priceLabel'>;
  urgentBadgeLabel: string;
};

const svgPlaceholder = `
<svg width="179" height="68" viewBox="0 0 179 68" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="30" height="14" rx="7" fill="#F4F4F4"/>
<rect y="24" width="179" height="5" rx="2.5" fill="#F4F4F4"/>
<rect y="63" width="97" height="5" rx="2.5" fill="#F4F4F4"/>
<rect x="116" y="63" width="63" height="5" rx="2.5" fill="#F4F4F4"/>
<rect y="33" width="179" height="5" rx="2.5" fill="#F4F4F4"/>
<rect y="42" width="179" height="5" rx="2.5" fill="#F4F4F4"/>
</svg>
`;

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
        pillBackgroundColor: theme.colors.promotionWashPrice,
        pillTextColor: theme.colors.homeOfferGridPricePillInk,
        plainPriceColor: theme.colors.foregroundRegular,
        urgentBadgeBg: theme.colors.promotionWashUrgent,
        urgentBadgeText: theme.colors.foregroundRegular,
        imagePlaceholderBg: theme.colors.homeOfferGridImagePlaceholderBg,
        imageBorderColor: theme.colors.homeOfferGridImageBorder,
      }),
    [isEmphasized, theme.colors],
  );

  const { value, onLayout } = usePaidServicesPromoBannerLayout();

  return (
    <View style={styles.root} testID='paid-services-promotion-preview-desktop'>
      <View style={styles.imageWrap}>
        <Image source={FALLBACK_IMAGE} style={styles.image} resizeMode='cover' />
        {vm.showUrgentBadge ? ( 
          <View style={styles.urgentBadge}>
            <Typography weight='semibold' style={styles.urgentBadgeText} numberOfLines={1}>
              {urgentBadgeLabel}
            </Typography>
          </View>
        ) : null}
      </View>
      <View style={styles.col}>
        <Typography weight='semibold' numberOfLines={1} ellipsizeMode='tail' style={styles.title}>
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
        <View onLayout={onLayout} style={{ flex: 1 }}>
          <SvgXml xml={svgPlaceholder} width={value.width} height={value.width / 2.5} />
        </View>
      </View>
    </View>
  );
});
