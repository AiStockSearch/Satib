import type { AppRestyleTheme } from '@/theme';

import type { CtaButtonColors, CtaButtonPaletteVariant, CtaButtonVariant } from './CtaButton.types';

type CtaButtonNonModalVariant = Exclude<
  CtaButtonVariant,
  'modalPrimary' | 'modalSecondary' | 'modalDestructive'
>;

function assertNever(value: never, message = 'Unexpected CTA palette variant'): never {
  throw new Error(`${message}: ${String(value)}`);
}

/**
 * Maps legacy variant names to the canonical palette keys.
 */
function normalizeCtaButtonVariant(variant: CtaButtonNonModalVariant): CtaButtonPaletteVariant {
  switch (variant) {
    case 'primary':
      return 'primarySolid';
    case 'success':
      return 'successSolid';
    case 'destructive':
      return 'dangerSolid';
    case 'secondary':
      return 'tertiarySolid';
    case 'ghost':
      return 'linkPrimary';
    case 'whiteSolid':
      return 'whiteSolid';
    case 'primarySolid':
      return 'primarySolid';
    case 'successSolid':
      return 'successSolid';
    case 'dangerSolid':
      return 'dangerSolid';
    case 'neutralSolid':
      return 'neutralSolid';
    case 'tertiarySolid':
      return 'tertiarySolid';
    case 'primarySubtle':
      return 'primarySubtle';
    case 'dangerSubtle':
      return 'dangerSubtle';
    case 'linkDanger':
      return 'linkDanger';
    case 'linkPrimary':
      return 'linkPrimary';
    default: {
      return assertNever(variant);
    }
  }
}

/**
 * Maps Restyle theme colors + CTA variant to button surface, label, and loader tokens.
 *
 * Example:
 * ```ts
 * const v = getCtaButtonColors(theme.colors, 'primarySolid');
 * ```
 */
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

  const resolvedVariant = normalizeCtaButtonVariant(variant);

  switch (resolvedVariant) {
    case 'whiteSolid':
      return {
        bg: colors.backgroundSurface,
        bgPressed: colors.buttonBackgroundPlain,
        disabledOpacity: 0.5,
        label: colors.foregroundRegular,
        labelPressed: colors.foregroundRegular,
        labelDisabled: colors.highlightPrimaryDisabled,
        loaderTrack: colors.foregroundSubdued,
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
        label: colors.figmaTextSecondary,
        labelPressed: colors.figmaTextPrimary,
        labelDisabled: colors.figmaTextTertiary,
        loaderTrack: colors.figmaTextTertiary,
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
        bg: colors.ctaGhostBg,
        bgPressed: colors.ctaGhostBg,
        disabledOpacity: 0.5,
        label: colors.figmaSystemError,
        labelPressed: colors.figmaSystemDangerPressedBg,
        labelDisabled: colors.figmaSystemError,
      };
    case 'linkPrimary':
      return {
        bg: colors.ctaGhostBg,
        bgPressed: colors.ctaGhostBg,
        disabledOpacity: 0.5,
        label: colors.figmaBasePrimary,
        labelPressed: colors.figmaBasePrimaryPressed,
        labelDisabled: colors.figmaBasePrimary,
      };
    default:
      return assertNever(resolvedVariant);
  }
}

/** Factory alias — same implementation as {@link getCtaButtonColors}. */
export const createCtaButtonColors = getCtaButtonColors;
