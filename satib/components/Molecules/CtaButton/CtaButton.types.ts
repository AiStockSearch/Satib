import type React from 'react';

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

export type CtaButtonProps = {
  label: string;
  flex?: boolean;
  onPress: () => void;
  testID?: string;
  /** Overrides the default accessibility label (visible `label` is still rendered). */
  accessibilityLabel?: string;
  accessibilityHint?: string;
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  variant?: CtaButtonVariant;
  size?: CtaButtonSize;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
};

