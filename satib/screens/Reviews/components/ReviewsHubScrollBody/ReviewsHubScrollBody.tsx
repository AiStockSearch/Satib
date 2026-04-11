import React, { memo, useCallback, useMemo } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, View, type ViewStyle } from 'react-native';
import { useLingui } from '@lingui/react';

import { ScreenOverlayState } from '@/components/Organisms/ScreenOverlayState';

import { ReviewItemCard } from '../ReviewItemCard';
import { ReviewsListHeader } from '../ReviewsListHeader';
import type { ReviewItemModel } from '../../Reviews.types';
import type { ReviewsHubScrollBodyProps } from './ReviewsHubScrollBody.types';

const ItemGapSeparator = memo(function ItemGapSeparator({ gapStyle }: { gapStyle: ViewStyle }) {
  return <View style={gapStyle} />;
});

export const ReviewsHubScrollBody = memo(function ReviewsHubScrollBody({
  styles,
  profileRatingStarFilled,
  reviews,
  overlayMode,
  overlayCopy,
  onOverlayRetry,
  listRefreshing,
  onRefresh,
  onEndReached,
  listLoadingMore,
  productLinePrefix,
  replyCtaLabel,
  onPressReviewMore,
  onPressReviewReply,
  canReplyToReviews,
  showMyTabs,
  myActiveTab,
  onChangeMyTab,
  incomingTabLabel,
  outgoingTabLabel,
  showCreateReviewCta,
  createReviewCtaLabel,
  onPressCreateReview,
  averageRatingText,
  summarySubtitle,
  summaryReviewsCountLabel,
  summaryHint,
  distribution,
}: ReviewsHubScrollBodyProps) {
  const { i18n } = useLingui();

  const renderItem = useCallback(
    ({ item }: { item: ReviewItemModel }) => (
      <ReviewItemCard
        item={item}
        productLinePrefix={productLinePrefix}
        replyCtaLabel={replyCtaLabel}
        onPressMore={onPressReviewMore}
        onPressReply={onPressReviewReply}
        canReply={canReplyToReviews}
      />
    ),
    [canReplyToReviews, onPressReviewMore, onPressReviewReply, productLinePrefix, replyCtaLabel]
  );

  const refreshEl = useMemo(
    () => (
      <RefreshControl refreshing={listRefreshing} onRefresh={onRefresh} tintColor={profileRatingStarFilled} />
    ),
    [listRefreshing, onRefresh, profileRatingStarFilled]
  );

  const listHeader = useMemo(
    () => (
      <ReviewsListHeader
        styles={styles}
        showMyTabs={showMyTabs}
        myActiveTab={myActiveTab}
        onChangeMyTab={onChangeMyTab}
        incomingTabLabel={incomingTabLabel}
        outgoingTabLabel={outgoingTabLabel}
        showCreateReviewCta={showCreateReviewCta}
        createReviewCtaLabel={createReviewCtaLabel}
        onPressCreateReview={onPressCreateReview}
        averageRatingText={averageRatingText}
        summarySubtitle={summarySubtitle}
        summaryReviewsCountLabel={summaryReviewsCountLabel}
        summaryHint={summaryHint}
        distribution={distribution}
      />
    ),
    [
      styles,
      showMyTabs,
      myActiveTab,
      onChangeMyTab,
      incomingTabLabel,
      outgoingTabLabel,
      showCreateReviewCta,
      createReviewCtaLabel,
      onPressCreateReview,
      averageRatingText,
      summarySubtitle,
      summaryReviewsCountLabel,
      summaryHint,
      distribution,
    ]
  );

  const itemSeparator = useCallback(() => <ItemGapSeparator gapStyle={styles.itemGap} />, [styles.itemGap]);

  const listFooter = useMemo(
    () =>
      listLoadingMore ? (
        <View style={styles.footerLoader}>
          <ActivityIndicator color={profileRatingStarFilled} />
        </View>
      ) : (
        <View style={styles.footerInset} />
      ),
    [listLoadingMore, profileRatingStarFilled, styles.footerInset, styles.footerLoader]
  );

  return (
    <ScreenOverlayState mode={overlayMode} copy={overlayCopy} onRetry={onOverlayRetry}>
      <FlatList
        data={reviews}
        extraData={i18n.locale}
        keyExtractor={(x) => x.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        style={styles.list}
        contentContainerStyle={styles.content}
        refreshControl={refreshEl}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.35}
        ListHeaderComponent={listHeader}
        ItemSeparatorComponent={itemSeparator}
        ListFooterComponent={listFooter}
      />
    </ScreenOverlayState>
  );
});
