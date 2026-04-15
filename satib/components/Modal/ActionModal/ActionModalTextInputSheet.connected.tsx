import React from 'react';

import { ActionModalTextInputSheetScreen } from './ActionModalTextInputSheet.screen';
import type { ActionModalTextInputSheetProps } from './ActionModalTextInputSheet.types';

export function ActionModalTextInputSheetConnected({
  testIDPrefix = 'action-modal-text-input',
  ...rest
}: ActionModalTextInputSheetProps) {
  return (
    <ActionModalTextInputSheetScreen
      {...rest}
      
      testIDPrefix={testIDPrefix}
    />
  );
}

