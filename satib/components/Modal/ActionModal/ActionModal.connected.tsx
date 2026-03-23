import React from 'react';

import { ActionModalScreen } from './ActionModal.screen';
import type { ActionModalProps } from './ActionModal.types';

export function ActionModalConnected({
  primaryButtonColor = '#DA354D',
  secondaryButtonColor = '#E7E7EA',
  testIDPrefix = 'action-modal',
  ...rest
}: ActionModalProps) {
  return (
    <ActionModalScreen
      {...rest}
      primaryButtonColor={primaryButtonColor}
      secondaryButtonColor={secondaryButtonColor}
      testIDPrefix={testIDPrefix}
    />
  );
}
