import React from 'react';

import { StatusModalScreen } from './StatusModal.screen';
import type { StatusModalProps } from './StatusModal.types';

export function StatusModalConnected({
  iconType = 'success',
  accentColor = '#6EC684',
  testIDPrefix = 'status-modal',
  ...rest
}: StatusModalProps) {
  return (
    <StatusModalScreen
      {...rest}
      iconType={iconType}
      accentColor={accentColor}
      testIDPrefix={testIDPrefix}
    />
  );
}
