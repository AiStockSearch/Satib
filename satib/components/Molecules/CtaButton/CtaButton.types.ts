import type React from 'react';
import type { StyleProp, TextStyle } from 'react-native';

export type CtaButtonVariant =
  | 'primarySolid'
  | 'successSolid'
  | 'dangerSolid'
  | 'neutralSolid'
  | 'primarySubtle'
  | 'dangerSubtle'
  | 'tertiarySolid'
  | 'linkPrimary'
  | 'linkDanger'
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'destructive'
  | 'modalPrimary'
  | 'modalSecondary'
  | 'modalDestructive'
  | 'whiteSolid'
  | 'success';

export type CtaButtonSize = 's' | 'm' | 'l' | 'xl';

/** Variant keys that map to entries in `getCtaButtonColors` (after legacy normalization, excluding modals). */
export type CtaButtonPaletteVariant =
  | 'whiteSolid'
  | 'primarySolid'
  | 'successSolid'
  | 'dangerSolid'
  | 'neutralSolid'
  | 'tertiarySolid'
  | 'primarySubtle'
  | 'dangerSubtle'
  | 'linkDanger'
  | 'linkPrimary';

/** Resolved palette for one CTA variant (surface, labels, loader track). */
export type CtaButtonColors = {
  bg: string;
  bgPressed: string;
  label: string;
  labelPressed: string;
  labelDisabled: string;
  loaderTrack?: string;
  disabledOpacity: number;
};

export type CtaButtonProps = {
  label: string;
  flex?: boolean;
  onPress: () => void;
  testID?: string;
  /** Overrides the default accessibility label (`label` is used when omitted). */
  accessibilityLabel?: string;
  accessibilityHint?: string;
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  variant?: CtaButtonVariant;
  size?: CtaButtonSize;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
  labelStyle?: StyleProp<TextStyle>;
};

/** Input to {@link createCtaButtonRenderPlan}. */
export type CtaButtonRenderPlanInput = {
  loading: boolean;
  hasLeftSlot: boolean;
  hasRightSlot: boolean;
};

/** Layout flags for CTA content row (slots + loading). */
export type CtaButtonRenderPlan = {
  showLeadingSlot: boolean;
  useLabelContainerWithSlots: boolean;
  showRightSlot: boolean;
};

/** Input to {@link createCtaButtonAccessibilityProps}. */
export type CtaButtonAccessibilityInput = {
  label: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  disabled: boolean;
  loading: boolean;
};
