import type { TypographyProps, TypographyVariant, TypographyWeight } from '@/components/Typography';

export type SettingsDescriptionTextProps = {
  text: string;
  testID?: string;
  variant?: TypographyVariant;
  weight?: TypographyWeight;
  color?: string;
  style?: TypographyProps['style'];
};

