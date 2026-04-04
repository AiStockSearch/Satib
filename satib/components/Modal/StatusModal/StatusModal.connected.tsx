import React from 'react';
import { useTheme } from '@shopify/restyle';

import type { CtaButtonVariant } from '@/components/Molecules/CtaButton/CtaButton.types';
import type { AppRestyleTheme } from '@/theme';

import { StatusModalScreen } from './StatusModal.screen';
import type { StatusModalIconType, StatusModalProps } from './StatusModal.types';

function defaultAccentForIcon(colors: AppRestyleTheme['colors'], iconType: StatusModalIconType): string {
  switch (iconType) {
    case 'error':
      return colors.figmaSystemError;
    case 'caution':
      return colors.listingDetailsStarOn;
    case 'info':
      return colors.figmaBasePrimary;
    case 'mail':
      return colors.modalIconSecondary;
    case 'success':
    default:
      return colors.figmaSystemSuccess;
  }
}

function defaultPrimaryVariant(iconType: StatusModalIconType): CtaButtonVariant {
  switch (iconType) {
    case 'error':
      return 'dangerSolid';
    case 'caution':
    case 'info':
      return 'primarySolid';
    case 'mail':
    case 'success':
    default:
      return 'successSolid';
  }
}

export function StatusModalConnected({
  iconType = 'success',
  accentColor: accentColorProp,
  primaryButtonVariant: primaryVariantProp,
  testIDPrefix = 'status-modal',
  ...rest
}: StatusModalProps) {
  const theme = useTheme<AppRestyleTheme>();
  const accentColor = accentColorProp ?? defaultAccentForIcon(theme.colors, iconType);
  const primaryButtonVariant = primaryVariantProp ?? defaultPrimaryVariant(iconType);

  return (
    <StatusModalScreen
      {...rest}
      iconType={iconType}
      accentColor={accentColor}
      primaryButtonVariant={primaryButtonVariant}
      testIDPrefix={testIDPrefix}
    />
  );
}
