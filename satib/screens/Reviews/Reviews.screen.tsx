import { useTheme } from '@shopify/restyle';
import React, { memo, useCallback, useMemo } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, View } from 'react-native';

import { TAB_BAR_HEIGHT } from '@/components/AppBottomTabs/AppBottomTabs.styles';
import { CtaButton } from '@/components/Molecules/CtaButton';
import { ActionModal } from '@/components/Modal/ActionModal';
import { StatusModal } from '@/components/Modal/StatusModal';
import { ReviewActionsModal } from '@/components/Modal/ReviewActionsModal';
import { CreateReviewModal } from '@/components/Modal/CreateReviewModal';
import { ReviewReplyModal } from '@/components/Modal/ReviewReplyModal';
import { ReviewReportModal } from '@/components/Modal/ReviewReportModal';
import { ScreenOverlayState } from '@/components/Organisms/ScreenOverlayState';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';
import { AppHeader } from '@/wrapper/AppHeader';

import { ReviewItemCard } from './components/ReviewItemCard';
import { ReviewsHubTabs } from './components/ReviewsHubTabs';
import { ReviewsSummaryCard } from './components/ReviewsSummaryCard';
import type { ReviewItemModel, ReviewsViewProps } from './Reviews.types';

const REVIEW_REPLY_MAX_LEN = 4000;

function createScreenStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.settingsScreenCanvas,
    },
    chrome: {
      flex: 1,
      position: 'relative',
      overflow: 'hidden',
    },
    content: {
      paddingHorizontal: s(12),
      paddingTop: vs(12),
    },
    headerSummary: {
      marginBottom: vs(2),
    },
    ctaGap: {
      height: vs(10),
    },
    sectionGap: {
      height: vs(8),
    },
    itemGap: {
      height: vs(8),
    },
    footerInset: {
      height: TAB_BAR_HEIGHT + vs(20),
    },
    footerLoader: {
      paddingVertical: vs(16),
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
}

export const ReviewsView = memo(function ReviewsView({
  title,
  averageRatingText,
  summarySubtitle,
  summaryReviewsCountLabel,
  summaryHint,
  distribution,
  reviews,
  onPressBack,
  onPressReviewMore,
  onPressReviewReply,
  canReplyToReviews = true,
  productLinePrefix,
  replyCtaLabel,
  overlayMode,
  overlayCopy,
  onOverlayRetry,
  onEndReached,
  onRefresh,
  listRefreshing,
  listLoadingMore,
  showMyTabs,
  myActiveTab,
  onChangeMyTab,
  incomingTabLabel,
  outgoingTabLabel,
  reviewActionsModalVisible,
  onCloseReviewActionsModal,
  onSelectReviewAction,
  reviewActions,
  reviewReportModalVisible,
  reviewReportReasonIds,
  reviewReportComment,
  onCloseReviewReportModal,
  onToggleReviewReportReason,
  onChangeReviewReportComment,
  onSubmitReviewReport,
  onCancelReviewReport,
  reviewReportSubmitting = false,
  reviewReplyModalVisible,
  reviewReplyText,
  reviewReplySubmitting = false,
  onCloseReviewReplyModal,
  onChangeReviewReplyText,
  onSubmitReviewReply,
  reportReasons,
  showCreateReviewCta = false,
  createReviewCtaLabel = '',
  onPressCreateReview,
  createReviewModalVisible = false,
  createReviewSubtitle,
  createReviewRating = 5,
  createReviewComment = '',
  createReviewSubmitting = false,
  onCloseCreateReviewModal,
  onChangeCreateReviewRating,
  onChangeCreateReviewComment,
  onSubmitCreateReview,
  reviewsFeedbackModal,
  onCloseReviewsFeedbackModal,
  reviewsDeleteConfirmVisible,
  reviewsDeleteConfirmCopy,
  onConfirmReviewsDelete,
  onCloseReviewsDeleteConfirm,
  reviewsDeleteConfirmLoading,
}: ReviewsViewProps) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createScreenStyles(theme.colors), [theme.colors]);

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
      <RefreshControl
        refreshing={listRefreshing}
        onRefresh={onRefresh}
        tintColor={theme.colors.profileRatingStarFilled}
      />
    ),
    [listRefreshing, onRefresh, theme.colors.profileRatingStarFilled]
  );

  return (
    <View style={styles.screen}>
      <AppHeader variant='light' title={title} canGoBack onPressBack={onPressBack} backgroundColor={theme.colors.settingsScreenCanvas} />

      <View style={styles.chrome}>
        <ScreenOverlayState mode={overlayMode} copy={overlayCopy} onRetry={onOverlayRetry}>
          <FlatList
            data={reviews}
            keyExtractor={(x) => x.id}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
            refreshControl={refreshEl}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.35}
            ListHeaderComponent={
              <View style={styles.headerSummary}>
                {showMyTabs ? (
                  <ReviewsHubTabs
                    active={myActiveTab}
                    incomingLabel={incomingTabLabel}
                    outgoingLabel={outgoingTabLabel}
                    onChange={onChangeMyTab}
                  />
                ) : null}
                {showCreateReviewCta && onPressCreateReview ? (
                  <>
                    <CtaButton
                      label={createReviewCtaLabel}
                      onPress={onPressCreateReview}
                      variant='successSolid'
                      size='m'
                      fullWidth
                      testID='reviews-create-open'
                    />
                    <View style={styles.ctaGap} />
                  </>
                ) : null}
                <ReviewsSummaryCard
                  averageRatingText={averageRatingText}
                  summarySubtitle={summarySubtitle}
                  reviewsCountLabel={summaryReviewsCountLabel}
                  summaryHint={summaryHint}
                  distribution={distribution}
                />
                <View style={styles.sectionGap} />
              </View>
            }
            ItemSeparatorComponent={() => <View style={styles.itemGap} />}
            ListFooterComponent={
              listLoadingMore ? (
                <View style={styles.footerLoader}>
                  <ActivityIndicator color={theme.colors.profileRatingStarFilled} />
                </View>
              ) : (
                <View style={styles.footerInset} />
              )
            }
          />
        </ScreenOverlayState>
      </View>

      <ReviewActionsModal
        visible={reviewActionsModalVisible}
        onClose={onCloseReviewActionsModal}
        onSelectAction={onSelectReviewAction}
        actions={reviewActions}
      />
      <ReviewReportModal
        visible={reviewReportModalVisible}
        reasons={reportReasons}
        selectedReasonIds={reviewReportReasonIds}
        comment={reviewReportComment}
        onClose={onCloseReviewReportModal}
        onToggleReason={onToggleReviewReportReason}
        onChangeComment={onChangeReviewReportComment}
        onSubmit={onSubmitReviewReport}
        onCancel={onCancelReviewReport}
        submitLoading={reviewReportSubmitting}
      />
      <ReviewReplyModal
        visible={reviewReplyModalVisible}
        value={reviewReplyText}
        submitLoading={reviewReplySubmitting}
        inputMaxLength={REVIEW_REPLY_MAX_LEN}
        onClose={onCloseReviewReplyModal}
        onChangeValue={onChangeReviewReplyText}
        onSubmit={onSubmitReviewReply}
      />
      {onCloseCreateReviewModal && onChangeCreateReviewRating && onChangeCreateReviewComment && onSubmitCreateReview ? (
        <CreateReviewModal
          visible={createReviewModalVisible}
          subtitle={createReviewSubtitle}
          rating={createReviewRating}
          comment={createReviewComment}
          submitLoading={createReviewSubmitting}
          onClose={onCloseCreateReviewModal}
          onChangeRating={onChangeCreateReviewRating}
          onChangeComment={onChangeCreateReviewComment}
          onSubmit={onSubmitCreateReview}
        />
      ) : null}

      <StatusModal
        visible={reviewsFeedbackModal !== null}
        iconType={reviewsFeedbackModal?.iconType}
        title={reviewsFeedbackModal?.title ?? ''}
        description={reviewsFeedbackModal?.description ?? ''}
        buttonLabel={reviewsFeedbackModal?.buttonLabel ?? ''}
        primaryButtonVariant={reviewsFeedbackModal?.primaryButtonVariant}
        onClose={onCloseReviewsFeedbackModal}
        testIDPrefix='reviews-feedback'
      />

      <ActionModal
        visible={reviewsDeleteConfirmVisible}
        title={reviewsDeleteConfirmCopy?.title ?? ''}
        description={reviewsDeleteConfirmCopy?.description ?? ''}
        primaryLabel={reviewsDeleteConfirmCopy?.primaryLabel ?? ''}
        secondaryLabel={reviewsDeleteConfirmCopy?.secondaryLabel ?? ''}
        onPrimaryPress={onConfirmReviewsDelete}
        onSecondaryPress={onCloseReviewsDeleteConfirm}
        primaryLoading={reviewsDeleteConfirmLoading}
        testIDPrefix='reviews-delete-confirm'
      />
    </View>
  );
});
