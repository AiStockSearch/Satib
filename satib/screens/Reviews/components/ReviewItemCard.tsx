import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { SymbolView } from 'expo-symbols';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import type { ReviewItemModel } from '../Reviews.types';

type ReviewItemCardProps = {
  item: ReviewItemModel;
  onPressMore: (reviewId: string) => void;
  onPressReply: (reviewId: string) => void;
  canReply?: boolean;
};

export const ReviewItemCard = memo(function ReviewItemCard({
  item,
  onPressMore,
  onPressReply,
  canReply = true,
}: ReviewItemCardProps) {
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
          <SymbolView name={'ellipsis' as any} size={16} tintColor='hsla(0, 0%, 0%, 0.45)' />
        </Pressable>
      </View>

      <View style={styles.starsRow}>
        {Array.from({ length: 5 }).map((_, idx) => (
          <SymbolView
            key={`${item.id}-star-${idx}`}
            name={'star.fill' as any}
            size={12}
            tintColor={idx < item.rating ? 'rgb(243,188,55)' : 'hsla(0, 0%, 0%, 0.12)'}
          />
        ))}
      </View>

      <Typography variant='caption' weight='regular' style={styles.product} numberOfLines={1}>
        Товар: {item.productText}
      </Typography>

      <Typography variant='caption' weight='regular' style={styles.body} numberOfLines={4}>
        {item.text}
      </Typography>

      {canReply ? (
        <Pressable accessibilityRole='button' style={styles.replyBtn} onPress={() => onPressReply(item.id)} testID={`review-reply-${item.id}`}>
          <Typography variant='caption' weight='medium' style={styles.replyBtnText}>
            Ответить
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

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: s(12),
    paddingTop: vs(10),
    paddingBottom: vs(10),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  author: {
    color: 'rgb(36,36,36)',
  },
  date: {
    marginTop: vs(2),
    color: 'hsla(0, 0%, 0%, 0.45)',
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
    color: 'hsla(0, 0%, 0%, 0.45)',
  },
  body: {
    marginTop: vs(6),
    color: 'rgb(48,48,48)',
    lineHeight: 18,
  },
  replyBtn: {
    marginTop: vs(8),
    alignSelf: 'flex-start',
    borderRadius: 6,
    backgroundColor: 'rgb(243,244,246)',
    paddingHorizontal: s(8),
    paddingVertical: vs(4),
  },
  replyBtnText: {
    color: 'hsla(0, 0%, 0%, 0.65)',
  },
  replyCard: {
    marginTop: vs(10),
    borderRadius: 10,
    backgroundColor: 'rgb(247,247,248)',
    paddingHorizontal: s(10),
    paddingVertical: vs(8),
  },
});

