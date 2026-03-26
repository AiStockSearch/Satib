import React from 'react';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';

import { StatusModalScreen } from './StatusModal.screen';
import type { StatusModalProps } from './StatusModal.types';

export function StatusModalConnected({
  iconType = 'success',
  accentColor: accentColorProp,
  testIDPrefix = 'status-modal',
  ...rest
}: StatusModalProps) {
  const theme = useTheme<AppRestyleTheme>();
  const accentColor = accentColorProp ?? theme.colors.figmaSystemSuccess;

  return (
    <StatusModalScreen
      {...rest}
      iconType={iconType}
      accentColor={accentColor}
      testIDPrefix={testIDPrefix}
    />
  );
}
