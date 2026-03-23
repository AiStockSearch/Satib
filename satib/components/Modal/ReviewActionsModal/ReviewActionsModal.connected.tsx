import React from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { ReviewActionsModalScreen } from './ReviewActionsModal.screen';
import type { ReviewActionItem, ReviewActionsModalProps } from './ReviewActionsModal.types';

const DEFAULT_ACTIONS: ReviewActionItem[] = [{ id: 'report', label: 'Пожаловаться', iconName: 'exclamationmark.shield' }];

export function ReviewActionsModalConnected({
  visible,
  closeLabel,
  actions = DEFAULT_ACTIONS,
  onClose,
  onSelectAction,
}: ReviewActionsModalProps) {
  const { i18n } = useLingui();

  return (
    <ReviewActionsModalScreen
      visible={visible}
      closeLabel={closeLabel ?? i18n._(t`Закрыть`)}
      actions={actions}
      onClose={onClose}
      onSelectAction={onSelectAction}
    />
  );
}
