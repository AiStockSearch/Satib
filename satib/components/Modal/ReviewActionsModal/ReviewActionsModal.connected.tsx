import React from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { ReviewActionsModalScreen } from './ReviewActionsModal.screen';
import type { ReviewActionItem, ReviewActionsModalProps } from './ReviewActionsModal.types';

const DEFAULT_ACTIONS: ReviewActionItem[] = [{ id: 'report', label: 'Пожаловаться', iconName: 'exclamationmark.shield' }];

export function ReviewActionsModalConnected({
  visible,
  closeLabel,
  showCloseButton = true,
  closeButtonVariant = 'icon',
  actions = DEFAULT_ACTIONS,
  isLoading,
  errorText,
  emptyTitle,
  emptyDescription,
  retryLabel,
  onRetry,
  onClose,
  onSelect,
  onSelectAction,
}: ReviewActionsModalProps) {
  const { i18n } = useLingui();
  const handleSelect = onSelect ?? onSelectAction;

  if (!handleSelect) {
    throw new Error('ReviewActionsModal requires onSelect or onSelectAction');
  }

  return (
    <ReviewActionsModalScreen
      visible={visible}
      closeLabel={closeLabel ?? i18n._(t`Закрыть`)}
      showCloseButton={showCloseButton}
      closeButtonVariant={closeButtonVariant}
      actions={actions}
      isLoading={isLoading}
      errorText={errorText}
      emptyTitle={emptyTitle}
      emptyDescription={emptyDescription}
      retryLabel={retryLabel}
      onRetry={onRetry}
      onClose={onClose}
      onSelect={handleSelect}
    />
  );
}
