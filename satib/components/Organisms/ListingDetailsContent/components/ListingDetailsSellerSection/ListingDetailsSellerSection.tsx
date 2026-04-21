import { useTheme } from '@shopify/restyle';
import { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { AppImage } from '@/components/Molecules/AppImage';
import { ListingDetailsRatingStars } from '@/components/Molecules/ListingDetailsRatingStars';
import { Typography } from '@/components/Typography';
import { colors as colorsConstants } from '@/constants/Colors';
import { withRuntimeSafeBlock } from '@/core/runtime';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import type { ListingSellerModel } from '../../ListingDetailsContent.types';
import { parseRatingStars } from '../../utils/parseRatingStars';
import type { ListingDetailsSectionHeaderAction } from '../ListingDetailsSectionHeader';
import { ListingDetailsSectionHeader } from '../ListingDetailsSectionHeader';
import { useListingDetailsSharedStyles } from '../useListingDetailsSharedStyles';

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

function toReviewsLabel(raw: string, fallback: string): string {
  const base = raw.trim().length > 0 ? raw.trim() : fallback;
  if (!base) return '';
  if (/[A-Za-zА-Яа-яЁё]/.test(base)) return base;

  const match = base.match(/^(\d+)(\+)?$/);
  if (!match) return base;

  const value = Number(match[1]);
  const withPlus = match[2] ? '+' : '';
  const mod10 = value % 10;
  const mod100 = value % 100;
  const word = mod10 === 1 && mod100 !== 11 ? 'отзыв' : mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14) ? 'отзыва' : 'отзывов';
  return `${match[1]}${withPlus} ${word}`;
}

const svg = [
  {
    key: 'lastSeenText' as const,
    svg: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="8.00065" cy="8.00065" r="6.66667" stroke="currentColor"/>
<path d="M8 5.33398V7.82226C8 7.93371 8.0557 8.03778 8.14843 8.09961L10 9.33398" stroke="currentColor" stroke-linecap="round"/>
</svg>
`,
  },
  {
    key: 'replySpeedText' as const,
    svg: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8 10H6V8L12 2L14 4L8 10Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10.5 3.5L12.5 5.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M13.5 7.5V13C13.5 13.1326 13.4473 13.2598 13.3536 13.3536C13.2598 13.4473 13.1326 13.5 13 13.5H3C2.86739 13.5 2.74021 13.4473 2.64645 13.3536C2.55268 13.2598 2.5 13.1326 2.5 13V3C2.5 2.86739 2.55268 2.74021 2.64645 2.64645C2.74021 2.55268 2.86739 2.5 3 2.5H8.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,
  },
] as const satisfies ReadonlyArray<{ key: 'lastSeenText' | 'replySpeedText'; svg: string }>;

const ListingDetailsSellerSectionBase = memo(function ListingDetailsSellerSection({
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
        sellerTitle: { fontSize: s(16), lineHeight: vs(16), color: colorsConstants.mainColor.text },
        avatarImage: {
          width: vs(44),
          height: vs(44),
          borderRadius: 100,
          backgroundColor: colorsConstants.footerLink.background,
        },
        avatarFallback: {
          width: vs(44),
          height: vs(44),
          borderRadius: 100,
          backgroundColor: colorsConstants.footerLink.background,
          alignItems: 'center',
          justifyContent: 'center',
        },
        avatarFallbackText: {
          fontSize: s(16),
          lineHeight: vs(16),
          color: colorsConstants.mainColor.text,
        },
        ratingRow: { flexDirection: 'row', alignItems: 'flex-start', gap: vs(6), flexWrap: 'wrap' },
        reviewsBlock: { flexShrink: 1, minWidth: 0 },
        reviewsBlockBelow: { width: '100%' },
        reviewsLink: {
          fontSize: s(14),
          lineHeight: vs(14),
          color: colorsConstants.external.text,
        },
        reviewsLinkDisabled: {
          opacity: 0.45,
          textDecorationLine: 'none',
          color: colorsConstants.footerLink.text,
        },
        spaceTop8: { fontSize: s(16), lineHeight: vs(16), color: colorsConstants.mainColor.text },
        spaceTop4: { fontSize: s(14), lineHeight: vs(14), color: colorsConstants.mainColor.text },
        spaceTop2: { fontSize: s(12), lineHeight: vs(12), color: colorsConstants.footerLink.text },
      }),
    [theme],
  );

  const sellerInitial = seller.name.trim().charAt(0).toUpperCase() || 'A';
  const filledStars = parseRatingStars(seller.ratingText);
  const hasRating = seller.ratingText.trim().length > 0 && filledStars > 0;
  const ratingLabel = hasRating ? seller.ratingText : ratingMissing;
  const reviewsLinkLabel = toReviewsLabel(seller.reviewsText, reviewsDefault);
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
            <Typography weight='medium' numberOfLines={1} ellipsizeMode='tail' style={styles.spaceTop4}>
              {ratingLabel}
            </Typography>
            {hasRating ? <ListingDetailsRatingStars filledStars={filledStars} hasRating={hasRating} /> : null}
            <View style={[styles.reviewsBlock, !hasRating ? styles.reviewsBlockBelow : null]}>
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
        </View>
      </View>
      <View style={styles.metaRow}>
        <SvgXml xml={svg[0].svg} color={colorsConstants.footerLink.text} />
        <Typography weight='light' style={styles.spaceTop2}>
          {metaLastSeen}
        </Typography>
      </View>
      <View style={styles.metaRow}>
        <SvgXml xml={svg[1].svg} color={colorsConstants.footerLink.text} />
        <Typography weight='light' style={styles.spaceTop2}>
          {metaReply}
        </Typography>
      </View>
    </View>
  );
});

export const ListingDetailsSellerSection = withRuntimeSafeBlock(ListingDetailsSellerSectionBase, {
  blockName: 'ListingDetailsSellerSection',
});

