import React, { memo } from 'react';

import { ActionModal } from '@/components/Modal/ActionModal';
import { CreateReviewModal } from '@/components/Modal/CreateReviewModal';
import { ReviewActionsModal } from '@/components/Modal/ReviewActionsModal';
import { ReviewReplyModal } from '@/components/Modal/ReviewReplyModal';
import { ReviewReportModal } from '@/components/Modal/ReviewReportModal';
import { StatusModal } from '@/components/Modal/StatusModal';

import type { ReviewsScreenModalsProps } from '../../Reviews.types';

const REVIEW_REPLY_MAX_LEN = 4000;

export const ReviewsScreenModals = memo(function ReviewsScreenModals({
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
  reviewReportSubmitting,
  reportReasons,
  reviewReplyModalVisible,
  reviewReplyText,
  reviewReplySubmitting,
  onCloseReviewReplyModal,
  onChangeReviewReplyText,
  onSubmitReviewReply,
  createReviewModalVisible,
  createReviewSubtitle,
  createReviewRating,
  createReviewComment,
  createReviewSubmitting,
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
}: ReviewsScreenModalsProps) {
  return (
    <>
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
        submitLoading={reviewReportSubmitting ?? false}
      />
      <ReviewReplyModal
        visible={reviewReplyModalVisible}
        value={reviewReplyText}
        submitLoading={reviewReplySubmitting ?? false}
        inputMaxLength={REVIEW_REPLY_MAX_LEN}
        onClose={onCloseReviewReplyModal}
        onChangeValue={onChangeReviewReplyText}
        onSubmit={onSubmitReviewReply}
      />
      {onCloseCreateReviewModal && onChangeCreateReviewRating && onChangeCreateReviewComment && onSubmitCreateReview ? (
        <CreateReviewModal
          visible={createReviewModalVisible ?? false}
          subtitle={createReviewSubtitle}
          rating={createReviewRating ?? 5}
          comment={createReviewComment ?? ''}
          submitLoading={createReviewSubmitting ?? false}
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
    </>
  );
});
