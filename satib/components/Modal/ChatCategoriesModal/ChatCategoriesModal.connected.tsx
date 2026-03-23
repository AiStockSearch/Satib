import React from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { ChatCategoriesModalScreen } from './ChatCategoriesModal.screen';
import type { ChatCategoriesModalProps } from './ChatCategoriesModal.types';

export function ChatCategoriesModalConnected({
  visible,
  closeLabel,
  items,
  onClose,
  onSelect,
}: ChatCategoriesModalProps) {
  const { i18n } = useLingui();

  return (
    <ChatCategoriesModalScreen
      visible={visible}
      closeLabel={closeLabel ?? i18n._(t`Закрыть`)}
      items={items}
      onClose={onClose}
      onSelect={onSelect}
    />
  );
}
