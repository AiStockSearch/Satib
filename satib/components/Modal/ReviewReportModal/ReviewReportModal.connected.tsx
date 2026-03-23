import React from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { ReviewReportModalScreen } from './ReviewReportModal.screen';
import type { ReviewReportModalProps } from './ReviewReportModal.types';

export function ReviewReportModalConnected({
  visible,
  closeLabel,
  showCloseButton = true,
  title,
  reasonsTitle,
  commentLabel,
  commentPlaceholder,
  submitLabel,
  cancelLabel,
  selectedReasonIds,
  comment,
  reasons,
  onClose,
  onToggleReason,
  onChangeComment,
  onSubmit,
  onCancel,
}: ReviewReportModalProps) {
  const { i18n } = useLingui();

  return (
    <ReviewReportModalScreen
      visible={visible}
      closeLabel={closeLabel ?? i18n._(t`Закрыть`)}
      showCloseButton={showCloseButton}
      title={title ?? i18n._(t`Пожаловаться на отзыв`)}
      reasonsTitle={reasonsTitle ?? i18n._(t`Причина жалобы`)}
      commentLabel={commentLabel ?? i18n._(t`Комментарий`)}
      commentPlaceholder={commentPlaceholder ?? i18n._(t`Опишите причину жалобы`)}
      submitLabel={submitLabel ?? i18n._(t`Отправить жалобу`)}
      cancelLabel={cancelLabel ?? i18n._(t`Отмена`)}
      selectedReasonIds={selectedReasonIds}
      comment={comment}
      reasons={reasons}
      onClose={onClose}
      onToggleReason={onToggleReason}
      onChangeComment={onChangeComment}
      onSubmit={onSubmit}
      onCancel={onCancel}
    />
  );
}
