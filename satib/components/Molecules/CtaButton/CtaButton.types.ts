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
  | 'success';

export type CtaButtonSize = 's' | 'm' | 'l' | 'xl';

export type CtaButtonProps = {
  label: string;
  onPress: () => void;
  testID?: string;
  disabled?: boolean;
  loading?: boolean;
  variant?: CtaButtonVariant;
  size?: CtaButtonSize;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
};

