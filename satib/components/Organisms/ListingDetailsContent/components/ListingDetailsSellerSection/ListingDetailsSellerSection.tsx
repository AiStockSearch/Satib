import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { useTheme } from '@shopify/restyle';
import { SvgXml } from 'react-native-svg';

import { AppImage } from '@/components/Molecules/AppImage';
import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { ListingSellerModel } from '../../ListingDetailsContent.types';
import { parseRatingStars } from '../../utils/parseRatingStars';
import { useListingDetailsSharedStyles } from '../useListingDetailsSharedStyles';
import type { ListingDetailsSectionHeaderAction } from '../ListingDetailsSectionHeader';
import { ListingDetailsSectionHeader } from '../ListingDetailsSectionHeader';

type Props = {
  sectionTitle: string;
  ratingMissing: string;
  reviewsDefault: string;
  lastSeenMissing: string;
  replyMissing: string;
  seller: ListingSellerModel;
  onPressSeller: () => void;
  onPressReviews: () => void;
  headerAction?: ListingDetailsSectionHeaderAction;
  reviewsDisabled?: boolean;
};

/** Placeholder подставляется в рантайме цветом из темы (`listingDetailsDecorativeIconStroke`). */
const LDS_SVG_STROKE_TOKEN = '__LDS_ICON_STROKE__';

const svg = [
  {
    key: 'lastSeenText' as const,
    svg: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="8.00065" cy="8.00065" r="6.66667" stroke="${LDS_SVG_STROKE_TOKEN}"/>
<path d="M8 5.33398V7.82226C8 7.93371 8.0557 8.03778 8.14843 8.09961L10 9.33398" stroke="${LDS_SVG_STROKE_TOKEN}" stroke-linecap="round"/>
</svg>
`,
  },
  {
    key: 'replySpeedText' as const,
    svg: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8 10H6V8L12 2L14 4L8 10Z" stroke="${LDS_SVG_STROKE_TOKEN}" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10.5 3.5L12.5 5.5" stroke="${LDS_SVG_STROKE_TOKEN}" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M13.5 7.5V13C13.5 13.1326 13.4473 13.2598 13.3536 13.3536C13.2598 13.4473 13.1326 13.5 13 13.5H3C2.86739 13.5 2.74021 13.4473 2.64645 13.3536C2.55268 13.2598 2.5 13.1326 2.5 13V3C2.5 2.86739 2.55268 2.74021 2.64645 2.64645C2.74021 2.55268 2.86739 2.5 3 2.5H8.5" stroke="${LDS_SVG_STROKE_TOKEN}" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,
  },
] as const satisfies ReadonlyArray<{ key: 'lastSeenText' | 'replySpeedText'; svg: string }>;

export const ListingDetailsSellerSection = memo(function ListingDetailsSellerSection({
  sectionTitle,
  ratingMissing,
  reviewsDefault,
  lastSeenMissing,
  replyMissing,
  seller,
  onPressSeller,
  onPressReviews,
  headerAction,
  reviewsDisabled,
}: Props) {
  const theme = useTheme<AppRestyleTheme>();
  const shared = useListingDetailsSharedStyles();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: { gap: vs(6), position: 'relative' },
        headerRow: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: vs(8),
          marginVertical: vs(8),
          flex: 1,
          position: 'relative',
        },
        headerInfo: { gap: vs(6), justifyContent: 'center', flex: 1, flexShrink: 1 },
        sellerNamePressable: { flexShrink: 1 },
        metaRow: { gap: vs(4), flexDirection: 'row', alignItems: 'center' },
        sellerTitle: { fontSize: s(16), lineHeight: vs(16), color: theme.colors.listingDetailsTextPrimary },
        avatarImage: {
          width: vs(44),
          height: vs(44),
          borderRadius: 100,
          backgroundColor: theme.colors.listingDetailsAvatarImagePlaceholderBg,
        },
        avatarFallback: {
          width: vs(44),
          height: vs(44),
          borderRadius: 100,
          backgroundColor: theme.colors.listingDetailsAvatarFallbackBg,
          alignItems: 'center',
          justifyContent: 'center',
        },
        avatarFallbackText: {
          fontSize: s(16),
          lineHeight: vs(16),
          color: theme.colors.listingDetailsAvatarFallbackText,
        },
        ratingRow: { flexDirection: 'row', alignItems: 'flex-start', gap: vs(6) },
        starsRow: { flexDirection: 'row', alignItems: 'center', gap: s(2) },
        reviewsLink: {
          fontSize: s(14),
          lineHeight: vs(14),
          color: theme.colors.listingDetailsLink,
          textDecorationLine: 'underline',
        },
        reviewsLinkDisabled: {
          opacity: 0.45,
          textDecorationLine: 'none',
        },
        spaceTop8: { fontSize: s(16), lineHeight: vs(16), color: theme.colors.listingDetailsTextPrimary },
        spaceTop4: { fontSize: s(14), lineHeight: vs(14), color: theme.colors.listingDetailsTextPrimary },
        spaceTop2: { fontSize: s(12), lineHeight: vs(12), color: theme.colors.listingDetailsTextSecondary },
      }),
    [theme],
  );

  const sellerInitial = seller.name.trim().charAt(0).toUpperCase() || 'A';
  const strokeColor = theme.colors.listingDetailsDecorativeIconStroke;
  const filledStars = parseRatingStars(seller.ratingText);
  const hasRating = seller.ratingText.trim().length > 0 && filledStars > 0;
  const ratingLabel = hasRating ? seller.ratingText : ratingMissing;
  const reviewsLinkLabel = seller.reviewsText.trim().length > 0 ? seller.reviewsText : reviewsDefault;
  const metaLastSeen = seller.lastSeenText.trim().length > 0 ? seller.lastSeenText : lastSeenMissing;
  const metaReply = seller.replySpeedText.trim().length > 0 ? seller.replySpeedText : replyMissing;

  return (
    <View style={[shared.section, styles.container]}>
      <ListingDetailsSectionHeader title={sectionTitle} titleTextStyle={styles.sellerTitle} action={headerAction} />

      <View style={[styles.headerRow, { alignItems: 'flex-start' }]}>
        <Pressable onPress={onPressSeller} accessibilityRole='button'>
          {seller.avatarUri ? (
            <AppImage source={seller.avatarUri} containerStyle={styles.avatarImage} imageStyle={styles.avatarImage} contentFit='cover' />
          ) : (
            <View style={styles.avatarFallback}>
              <Typography weight='bold' numberOfLines={1} ellipsizeMode='tail' style={styles.avatarFallbackText}>
                {sellerInitial}
              </Typography>
            </View>
          )}
        </Pressable>
        <View style={styles.headerInfo}>
          <Pressable onPress={onPressSeller} accessibilityRole='button' style={styles.sellerNamePressable}>
            <Typography weight='semibold' numberOfLines={1} ellipsizeMode='tail' style={styles.spaceTop8}>
              {seller.name}
            </Typography>
          </Pressable>
          <View style={styles.ratingRow}>
            <Typography weight='light' numberOfLines={1} ellipsizeMode='tail' style={styles.spaceTop4}>
              {ratingLabel}
            </Typography>
            <View style={styles.starsRow}>
              {[0, 1, 2, 3, 4].map((index) => (
                <SymbolView
                  key={index}
                  name={(hasRating ? 'star.fill' : 'star') as any}
                  size={16}
                  tintColor={index < filledStars ? theme.colors.listingDetailsStarOn : theme.colors.listingDetailsStarOff}
                />
              ))}
            </View>
          </View>
          {reviewsDisabled ? (
            <Typography weight='medium' style={[styles.reviewsLink, styles.reviewsLinkDisabled]}>
              {reviewsLinkLabel}
            </Typography>
          ) : (
            <Pressable onPress={onPressReviews} accessibilityRole='link'>
              <Typography weight='medium' style={styles.reviewsLink}>
                {reviewsLinkLabel}
              </Typography>
            </Pressable>
          )}
        </View>
      </View>
      <View style={styles.metaRow}>
        <SvgXml xml={svg[0].svg.replace(new RegExp(LDS_SVG_STROKE_TOKEN, 'g'), strokeColor)} />
        <Typography weight='light' style={styles.spaceTop2}>
          {metaLastSeen}
        </Typography>
      </View>
      <View style={styles.metaRow}>
        <SvgXml xml={svg[1].svg.replace(new RegExp(LDS_SVG_STROKE_TOKEN, 'g'), strokeColor)} />
        <Typography weight='light' style={styles.spaceTop2}>
          {metaReply}
        </Typography>
      </View>
    </View>
  );
});

