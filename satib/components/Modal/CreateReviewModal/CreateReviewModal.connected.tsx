import React from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { CreateReviewModalScreen } from './CreateReviewModal.screen';
import type { CreateReviewModalProps } from './CreateReviewModal.types';

export function CreateReviewModalConnected({
  visible,
  closeLabel,
  showCloseButton = true,
  title,
  subtitle,
  ratingLabel,
  commentLabel,
  inputPlaceholder,
  submitLabel,
  rating,
  comment,
  submitLoading = false,
  onClose,
  onChangeRating,
  onChangeComment,
  onSubmit,
}: CreateReviewModalProps) {
  const { i18n } = useLingui();

  return (
    <CreateReviewModalScreen
      visible={visible}
      closeLabel={closeLabel ?? i18n._(t`Закрыть`)}
      showCloseButton={showCloseButton}
      title={title ?? i18n._(t`Новый отзыв`)}
      subtitle={subtitle}
      ratingLabel={ratingLabel ?? i18n._(t`Оценка`)}
      commentLabel={commentLabel ?? i18n._(t`Комментарий`)}
      inputPlaceholder={inputPlaceholder ?? i18n._(t`Расскажите о товаре и сделке`)}
      submitLabel={submitLabel ?? i18n._(t`Отправить отзыв`)}
      rating={rating}
      comment={comment}
      submitLoading={submitLoading}
      onClose={onClose}
      onChangeRating={onChangeRating}
      onChangeComment={onChangeComment}
      onSubmit={onSubmit}
    />
  );
}
