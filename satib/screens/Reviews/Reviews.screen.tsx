import React, { memo, useCallback } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { AppHeader } from '@/wrapper/AppHeader';
import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/AppBottomTabs.styles';
import { ReviewActionsModal } from '@/components/Modal/ReviewActionsModal';
import { ReviewReplyModal } from '@/components/Modal/ReviewReplyModal';
import { ReviewReportModal } from '@/components/Modal/ReviewReportModal';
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
  onPressReviewMore,
  onPressReviewReply,
  canReplyToReviews = true,
  reviewActionsModalVisible,
  onCloseReviewActionsModal,
  onSelectReviewAction,
  reviewReportModalVisible,
  reviewReportReasonIds,
  reviewReportComment,
  onCloseReviewReportModal,
  onToggleReviewReportReason,
  onChangeReviewReportComment,
  onSubmitReviewReport,
  onCancelReviewReport,
  reviewReplyModalVisible,
  reviewReplyText,
  onCloseReviewReplyModal,
  onChangeReviewReplyText,
  onSubmitReviewReply,
}: ReviewsViewProps) {
  const renderItem = useCallback(
    ({ item }: { item: ReviewItemModel }) => (
      <ReviewItemCard
        item={item}
        onPressMore={onPressReviewMore}
        onPressReply={onPressReviewReply}
        canReply={canReplyToReviews}
      />
    ),
    [canReplyToReviews, onPressReviewMore, onPressReviewReply]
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

      <ReviewActionsModal
        visible={reviewActionsModalVisible}
        onClose={onCloseReviewActionsModal}
        onSelectAction={onSelectReviewAction}
      />
      <ReviewReportModal
        visible={reviewReportModalVisible}
        reasons={[
          { id: 'offensive', label: 'Отзыв содержит оскорбления или грубость' },
          { id: 'false', label: 'Ложная информация' },
          { id: 'spam', label: 'Спам или реклама' },
          { id: 'rules', label: 'Нарушает правила платформы' },
          { id: 'other', label: 'Другое' },
        ]}
        selectedReasonIds={reviewReportReasonIds}
        comment={reviewReportComment}
        onClose={onCloseReviewReportModal}
        onToggleReason={onToggleReviewReportReason}
        onChangeComment={onChangeReviewReportComment}
        onSubmit={onSubmitReviewReport}
        onCancel={onCancelReviewReport}
      />
      <ReviewReplyModal
        visible={reviewReplyModalVisible}
        value={reviewReplyText}
        onClose={onCloseReviewReplyModal}
        onChangeValue={onChangeReviewReplyText}
        onSubmit={onSubmitReviewReply}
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

