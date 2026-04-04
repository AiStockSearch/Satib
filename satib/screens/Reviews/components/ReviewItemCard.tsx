import { useTheme } from '@shopify/restyle';
import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { ReviewItemModel } from '../Reviews.types';

type ReviewItemCardProps = {
  item: ReviewItemModel;
  productLinePrefix: string;
  replyCtaLabel: string;
  onPressMore: (reviewId: string) => void;
  onPressReply: (reviewId: string) => void;
  canReply?: boolean;
};

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    card: {
      backgroundColor: colors.settingsCardSurface,
      borderRadius: 12,
      paddingHorizontal: s(12),
      paddingTop: vs(10),
      paddingBottom: vs(10),
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.settingsCardBorder,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    author: {
      color: colors.profileNameOnCanvas,
    },
    date: {
      marginTop: vs(2),
      color: colors.profileReviewsMuted,
    },
    moreBtn: {
      width: 28,
      height: 28,
      alignItems: 'center',
      justifyContent: 'center',
    },
    starsRow: {
      marginTop: vs(4),
      flexDirection: 'row',
      gap: s(2),
    },
    product: {
      marginTop: vs(6),
      color: colors.profileReviewsMuted,
    },
    body: {
      marginTop: vs(6),
      color: colors.profileNameOnCanvas,
      lineHeight: 18,
    },
    replyBtn: {
      marginTop: vs(8),
      alignSelf: 'flex-start',
      borderRadius: 6,
      backgroundColor: colors.notificationFeedTrayNeutral,
      paddingHorizontal: s(8),
      paddingVertical: vs(4),
    },
    replyBtnText: {
      color: colors.advertisementListItemSecondary,
    },
    replyCard: {
      marginTop: vs(10),
      borderRadius: 10,
      backgroundColor: colors.notificationFeedTrayNeutral,
      paddingHorizontal: s(10),
      paddingVertical: vs(8),
    },
  });
}

export const ReviewItemCard = memo(function ReviewItemCard({
  item,
  productLinePrefix,
  replyCtaLabel,
  onPressMore,
  onPressReply,
  canReply = true,
}: ReviewItemCardProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);
  const starFilled = theme.colors.profileRatingStarFilled;
  const starEmpty = theme.colors.profileRatingStarEmpty;
  const moreTint = theme.colors.advertisementListItemSecondary;

  return (
    <View style={styles.card} testID={`review-item-${item.id}`}>
      <View style={styles.header}>
        <View>
          <Typography variant='caption' weight='semibold' style={styles.author}>
            {item.authorName}
          </Typography>
          <Typography variant='caption' weight='regular' style={styles.date}>
            {item.dateText}
          </Typography>
        </View>

        <Pressable accessibilityRole='button' style={styles.moreBtn} onPress={() => onPressMore(item.id)} testID={`review-more-${item.id}`}>
          <SymbolView name={'ellipsis' as any} size={16} tintColor={moreTint} />
        </Pressable>
      </View>

      <View style={styles.starsRow}>
        {Array.from({ length: 5 }).map((_, idx) => (
          <SymbolView
            key={`${item.id}-star-${idx}`}
            name={'star.fill' as any}
            size={12}
            tintColor={idx < item.rating ? starFilled : starEmpty}
          />
        ))}
      </View>

      <Typography variant='caption' weight='regular' style={styles.product} numberOfLines={1}>
        {productLinePrefix}: {item.productText}
      </Typography>

      <Typography variant='caption' weight='regular' style={styles.body} numberOfLines={4}>
        {item.text}
      </Typography>

      {canReply && !item.reply ? (
        <Pressable accessibilityRole='button' style={styles.replyBtn} onPress={() => onPressReply(item.id)} testID={`review-reply-${item.id}`}>
          <Typography variant='caption' weight='medium' style={styles.replyBtnText}>
            {replyCtaLabel}
          </Typography>
        </Pressable>
      ) : null}

      {item.reply ? (
        <View style={styles.replyCard}>
          <Typography variant='caption' weight='semibold' style={styles.author}>
            {item.reply.authorName}
          </Typography>
          <Typography variant='caption' weight='regular' style={styles.date}>
            {item.reply.dateText}
          </Typography>
          <Typography variant='caption' weight='regular' style={styles.body}>
            {item.reply.text}
          </Typography>
        </View>
      ) : null}
    </View>
  );
});
