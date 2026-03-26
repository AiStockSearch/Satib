import type { AppRestyleTheme } from '@/theme';

import type { CtaButtonVariant } from './CtaButton.types';

export type CtaButtonColors = {
  bg: string;
  bgPressed: string;
  label: string;
  labelPressed: string;
  labelDisabled: string;
  loaderTrack?: string;
  disabledOpacity: number;
};

export function getCtaButtonColors(
  colors: AppRestyleTheme['colors'],
  variant: CtaButtonVariant
): CtaButtonColors {
  if (variant === 'modalPrimary') {
    return {
      bg: colors.modalButtonPrimaryBg,
      bgPressed: colors.modalButtonPrimaryBg,
      disabledOpacity: 0.5,
      label: colors.modalButtonPrimaryLabel,
      labelPressed: colors.modalButtonPrimaryLabel,
      labelDisabled: colors.modalButtonPrimaryLabel,
      loaderTrack: colors.modalButtonPrimaryLabel,
    };
  }
  if (variant === 'modalSecondary') {
    return {
      bg: colors.modalButtonSecondaryBg,
      bgPressed: colors.modalButtonSecondaryBg,
      disabledOpacity: 0.5,
      label: colors.modalButtonSecondaryLabel,
      labelPressed: colors.modalButtonSecondaryLabel,
      labelDisabled: colors.modalButtonSecondaryLabel,
      loaderTrack: colors.modalButtonSecondaryLabel,
    };
  }
  if (variant === 'modalDestructive') {
    return {
      bg: colors.modalButtonDestructiveBg,
      bgPressed: colors.modalButtonDestructiveBg,
      disabledOpacity: 0.5,
      label: colors.modalButtonDestructiveLabel,
      labelPressed: colors.modalButtonDestructiveLabel,
      labelDisabled: colors.modalButtonDestructiveLabel,
      loaderTrack: colors.modalButtonDestructiveLabel,
    };
  }

  // Legacy semantic variants (kept for compatibility)
  if (variant === 'primary') variant = 'primarySolid';
  if (variant === 'success') variant = 'successSolid';
  if (variant === 'destructive') variant = 'dangerSolid';
  if (variant === 'secondary') variant = 'tertiarySolid';
  if (variant === 'ghost') variant = 'linkPrimary';

  switch (variant) {
    case 'whiteSolid':
      return {
        bg: 'white',
        bgPressed: colors.figmaTextInverse,
        disabledOpacity: 0.5,
        label: colors.figmaLoaderTrackOnSolidNeutral,
        labelPressed: colors.figmaLoaderTrackOnSolidNeutral,
        labelDisabled: colors.figmaLoaderTrackOnSolidNeutral,
        loaderTrack: colors.figmaLoaderTrackOnSolidNeutral,
      };
    case 'primarySolid':
      return {
        bg: colors.figmaBasePrimary,
        bgPressed: colors.figmaBasePrimaryPressed,
        disabledOpacity: 0.5,
        label: colors.figmaTextInverse,
        labelPressed: colors.figmaTextInverse,
        labelDisabled: colors.figmaTextInverse,
        loaderTrack: colors.figmaLoaderTrackOnSolidInverse,
      };
    case 'successSolid':
      return {
        bg: colors.figmaSystemSuccess,
        bgPressed: colors.figmaSystemSuccessPressed,
        disabledOpacity: 0.5,
        label: colors.figmaTextInverse,
        labelPressed: colors.figmaTextInverse,
        labelDisabled: colors.figmaTextInverse,
        loaderTrack: colors.figmaLoaderTrackOnSolidInverse,
      };
    case 'dangerSolid':
      return {
        bg: colors.figmaSystemError,
        bgPressed: colors.figmaSystemDangerPressedBg,
        disabledOpacity: 0.5,
        label: colors.figmaTextInverse,
        labelPressed: colors.figmaTextInverse,
        labelDisabled: colors.figmaTextInverse,
        loaderTrack: colors.figmaLoaderTrackOnSolidInverse,
      };
    case 'neutralSolid':
      return {
        bg: colors.figmaTextSecondary,
        bgPressed: colors.figmaTextPrimary,
        disabledOpacity: 0.3,
        label: colors.figmaTextInverse,
        labelPressed: colors.figmaTextInverse,
        labelDisabled: colors.figmaTextInverse,
        loaderTrack: colors.figmaLoaderTrackOnSolidInverse,
      };
    case 'tertiarySolid':
      return {
        bg: colors.figmaBgTertiary,
        bgPressed: colors.figmaSystemNeutralPressedBg,
        disabledOpacity: 0.5,
        label: colors.figmaTextPrimary,
        labelPressed: colors.figmaTextPrimary,
        labelDisabled: colors.figmaTextTertiary,
        loaderTrack: colors.figmaLoaderTrackOnSolidNeutral,
      };
    case 'primarySubtle':
      return {
        bg: colors.figmaPrimarySubtleBg,
        bgPressed: colors.figmaPrimarySubtlePressedBg,
        disabledOpacity: 0.5,
        label: colors.figmaBasePrimary,
        labelPressed: colors.figmaBasePrimaryPressed,
        labelDisabled: colors.figmaBasePrimary,
        loaderTrack: colors.figmaLoaderTrackOnSubtlePrimary,
      };
    case 'dangerSubtle':
      return {
        bg: colors.figmaDangerSubtleBg,
        bgPressed: colors.figmaDangerSubtlePressedBg,
        disabledOpacity: 0.5,
        label: colors.figmaSystemError,
        labelPressed: colors.figmaSystemError,
        labelDisabled: colors.figmaSystemError,
        loaderTrack: colors.figmaLoaderTrackOnSubtleDanger,
      };
    case 'linkDanger':
      return {
        bg: 'transparent',
        bgPressed: 'transparent',
        disabledOpacity: 0.5,
        label: colors.figmaSystemError,
        labelPressed: colors.figmaSystemDangerPressedBg,
        labelDisabled: colors.figmaSystemError,
      };
    case 'linkPrimary':
    default:
      return {
        bg: 'transparent',
        bgPressed: 'transparent',
        disabledOpacity: 0.5,
        label: colors.figmaBasePrimary,
        labelPressed: colors.figmaBasePrimaryPressed,
        labelDisabled: colors.figmaBasePrimary,
      };
  }
}

