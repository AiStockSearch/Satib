import React, { memo, useCallback } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/AppHeader';
import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/AppBottomTabs.styles';
import { s, vs } from '@/utils/scale';

import { ReviewItemCard } from './components/ReviewItemCard';
import { ReviewsSummaryCard } from './components/ReviewsSummaryCard';
import type { ReviewItemModel, ReviewsViewProps } from './Reviews.types';

export const ReviewsView = memo(function ReviewsView({
  screenBg,
  title,
  averageRatingText,
  summarySubtitle,
  summaryHint,
  distribution,
  reviews,
  onPressBack,
}: ReviewsViewProps) {
  const renderItem = useCallback(
    ({ item }: { item: ReviewItemModel }) => <ReviewItemCard item={item} />,
    []
  );

  return (
    <View style={[styles.screen, { backgroundColor: screenBg }]}>
      <AppHeader title={title} canGoBack onPressBack={onPressBack} />

      <FlatList
        data={reviews}
        keyExtractor={(x) => x.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.headerSummary}>
            <ReviewsSummaryCard
              averageRatingText={averageRatingText}
              summarySubtitle={summarySubtitle}
              summaryHint={summaryHint}
              distribution={distribution}
            />
            <View style={styles.sectionGap} />
          </View>
        }
        ItemSeparatorComponent={() => <View style={styles.itemGap} />}
        ListFooterComponent={<View style={{ height: TAB_BAR_HEIGHT + vs(20) }} />}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: s(12),
    paddingTop: vs(12),
  },
  headerSummary: {
    marginBottom: vs(2),
  },
  sectionGap: {
    height: vs(8),
  },
  itemGap: {
    height: vs(8),
  },
});

