import React from 'react';

import { ActionModalScreen } from './ActionModal.screen';
import type { ActionModalProps } from './ActionModal.types';

export function ActionModalConnected({
  testIDPrefix = 'action-modal',
  ...rest
}: ActionModalProps) {
  return (
    <ActionModalScreen
      {...rest}
      testIDPrefix={testIDPrefix}
    />
  );
}
