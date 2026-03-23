import React from 'react';
import { ChatContextActionsModalScreen } from './ChatContextActionsModal.screen';
import type { ChatContextActionsModalProps } from './ChatContextActionsModal.types';

export function ChatContextActionsModalConnected({
  visible,
  items,
  onClose,
  onSelect,
}: ChatContextActionsModalProps) {

  return (
    <ChatContextActionsModalScreen
      visible={visible}
      items={items}
      onClose={onClose}
      onSelect={onSelect}
    />
  );
}
