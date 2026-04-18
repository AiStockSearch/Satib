import { memo, useMemo } from 'react';
import { Image, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { useTheme, type AppRestyleTheme } from '@/theme';
import type { ListingPromotionPreviewListing, ListingPromotionPreviewVm } from '../../model/preview.model';

import { ReelsCommentGlyph, ReelsHeartGlyph, ReelsShareGlyph } from './reelsSocialGlyphs';
import { createPaidServicesPromotionPreviewReelsStyles } from './PaidServicesPromotionPreviewReels.styles';
import { IMAGE_SATIB } from '@/constants/favorites';

export type PaidServicesPromotionPreviewReelsProps = {
  vm: ListingPromotionPreviewVm;
  listing: ListingPromotionPreviewListing;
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
      <Image source={IMAGE_SATIB} style={styles.image} resizeMode='cover' />
      {vm.showUrgentBadge ? (
        <View style={styles.urgentBadge}>
          <Typography weight='semibold' style={styles.urgentBadgeText} numberOfLines={1}>
            {urgentBadgeLabel}
          </Typography>
        </View>
      ) : null}
      <View style={styles.rightRail}>
        <View style={styles.railStack}>
          <ReelsHeartGlyph color={theme.colors.foregroundRegular} />
          <Typography weight='medium' style={[styles.railLabel, { color: theme.colors.foregroundRegular }]}>
            {String(listing.reelsLikeCount)}
          </Typography>
        </View>
        <View style={styles.railStack}>
          <ReelsCommentGlyph color={theme.colors.foregroundRegular} />
          <Typography weight='medium' style={[styles.railLabel, { color: theme.colors.foregroundRegular }]}>
            {String(listing.reelsCommentCount)}
          </Typography>
        </View>
        <View style={styles.railStack}>
          <ReelsShareGlyph color={theme.colors.foregroundRegular} />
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
          </View>
          <View style={{ borderWidth: 1, paddingHorizontal: 4, borderRadius: 4, borderColor: theme.colors.foregroundRegular }}>
            <Typography weight='regular' style={styles.date} numberOfLines={1}>
              {listing.reelsDateLabel}
            </Typography>
          </View>
        </View>

        <Typography weight='regular' style={styles.description} numberOfLines={3}>
          {listing.reelsDescription}
        </Typography>
      </View>
    </View>
  );
});
