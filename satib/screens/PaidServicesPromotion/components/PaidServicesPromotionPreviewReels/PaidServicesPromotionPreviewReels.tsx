import { memo, useMemo } from 'react';
import { Image, View } from 'react-native';

import { Typography } from '@/components/Typography';
import type { PaidServicesPromotionPreviewMockListing } from '@/screens/PaidServicesPromotion/domain/paidServicesPromotionPreviewMock';
import type { ListingPromotionPreviewVm } from '@/screens/PaidServicesPromotion/domain/paidServicesPromotionPreview.types';
import { useTheme, type AppRestyleTheme } from '@/theme';

import { ReelsCommentGlyph, ReelsHeartGlyph, ReelsShareGlyph } from './reelsSocialGlyphs';
import { createPaidServicesPromotionPreviewReelsStyles } from './PaidServicesPromotionPreviewReels.styles';

export type PaidServicesPromotionPreviewReelsProps = {
  vm: ListingPromotionPreviewVm;
  listing: PaidServicesPromotionPreviewMockListing;
  urgentBadgeLabel: string;
};

export const PaidServicesPromotionPreviewReels = memo(function PaidServicesPromotionPreviewReels({
  vm,
  listing,
  urgentBadgeLabel,
}: PaidServicesPromotionPreviewReelsProps) {
  const theme = useTheme<AppRestyleTheme>();
  const iconColor = theme.colors.figmaTextInverse;

  const styles = useMemo(
    () =>
      createPaidServicesPromotionPreviewReelsStyles({
        scrimBackgroundColor: theme.colors.advertisementCardMediaOverlay,
        onImageText: theme.colors.figmaTextInverse,
        avatarFallbackBg: theme.colors.listingDetailsAvatarFallbackBg,
        avatarFallbackText: theme.colors.listingDetailsAvatarFallbackText,
        urgentBadgeBg: theme.colors.promotionWashUrgent,
        urgentBadgeText: theme.colors.foregroundRegular,
      }),
    [theme.colors],
  );

  const avatarLetter = listing.reelsUsername.trim().replace(/^@/, '').slice(0, 1).toUpperCase() || '?';

  return (
    <View style={styles.root} testID='paid-services-promotion-preview-reels'>
      <Image source={listing.image} style={styles.image} resizeMode='cover' />
      {vm.showUrgentBadge ? (
        <View style={styles.urgentBadge}>
          <Typography weight='semibold' style={styles.urgentBadgeText} numberOfLines={1}>
            {urgentBadgeLabel}
          </Typography>
        </View>
      ) : null}
      <View style={styles.rightRail}>
        <View style={styles.railStack}>
          <ReelsHeartGlyph color={iconColor} />
          <Typography weight='medium' style={styles.railLabel}>
            {String(listing.reelsLikeCount)}
          </Typography>
        </View>
        <View style={styles.railStack}>
          <ReelsCommentGlyph color={iconColor} />
          <Typography weight='medium' style={styles.railLabel}>
            {String(listing.reelsCommentCount)}
          </Typography>
        </View>
        <View style={styles.railStack}>
          <ReelsShareGlyph color={iconColor} />
        </View>
      </View>
      <View style={styles.bottomBand}>
        <View style={styles.bottomRow}>
          <View style={styles.avatar}>
            <Typography weight='bold' style={styles.avatarLetter}>
              {avatarLetter}
            </Typography>
          </View>
          <View style={styles.metaCol}>
            <Typography weight='semibold' style={styles.username} numberOfLines={1}>
              {listing.reelsUsername}
            </Typography>
            <Typography weight='regular' style={styles.date} numberOfLines={1}>
              {listing.reelsDateLabel}
            </Typography>
            <Typography weight='regular' style={styles.description} numberOfLines={3}>
              {listing.reelsDescription}
            </Typography>
          </View>
        </View>
      </View>
    </View>
  );
});
