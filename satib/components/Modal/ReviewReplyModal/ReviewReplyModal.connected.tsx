import React from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { ReviewReplyModalScreen } from './ReviewReplyModal.screen';
import type { ReviewReplyModalProps } from './ReviewReplyModal.types';

export function ReviewReplyModalConnected({
  visible,
  closeLabel,
  showCloseButton = true,
  title,
  inputPlaceholder,
  inputMaxLength = 4000,
  submitLabel,
  value,
  submitLoading = false,
  onClose,
  onChangeValue,
  onSubmit,
}: ReviewReplyModalProps) {
  const { i18n } = useLingui();

  return (
    <ReviewReplyModalScreen
      visible={visible}
      closeLabel={closeLabel ?? i18n._(t`Закрыть`)}
      showCloseButton={showCloseButton}
      title={title ?? i18n._(t`Ваш ответ`)}
      inputPlaceholder={inputPlaceholder ?? i18n._(t`Добавьте ответ`)}
      inputMaxLength={inputMaxLength}
      submitLabel={submitLabel ?? i18n._(t`Отправить`)}
      value={value}
      submitLoading={submitLoading}
      onClose={onClose}
      onChangeValue={onChangeValue}
      onSubmit={onSubmit}
    />
  );
}
