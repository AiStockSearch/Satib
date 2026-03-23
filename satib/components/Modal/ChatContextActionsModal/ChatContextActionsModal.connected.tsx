import React from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { ChatContextActionsModalScreen } from './ChatContextActionsModal.screen';
import type { ChatContextActionsModalProps } from './ChatContextActionsModal.types';

export function ChatContextActionsModalConnected({
  visible,
  closeLabel,
  showCloseButton = true,
  items,
  onClose,
  onSelect,
}: ChatContextActionsModalProps) {
  const { i18n } = useLingui();

  return (
    <ChatContextActionsModalScreen
      visible={visible}
      closeLabel={closeLabel ?? i18n._(t`Закрыть`)}
      showCloseButton={showCloseButton}
      items={items}
      onClose={onClose}
      onSelect={onSelect}
    />
  );
}
