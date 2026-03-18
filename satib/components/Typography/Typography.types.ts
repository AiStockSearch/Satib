import type { ReactNode } from 'react';
import type { TextProps as ThemedTextProps } from '@/components/Themed';

export type TypographyVariant =
  | 'inherit'
  | 'title'
  | 'h1'
  | 't'
  | 'span'
  | 'display'
  | 'heading1'
  | 'heading2'
  | 'body'
  | 'caption'
  | 'button';
export type TypographyFamily = 'inter' | 'interDisplay' | 'mono';

export type TypographyWeight =
  | 'regular'
  | 'light'
  | 'thin'
  | 'medium'
  | 'semibold'
  | 'bold'
  | 'black'
  | 'extraLight'
  | 'extraBold';

export type TypographyProps = Omit<ThemedTextProps, 'style' | 'children'> & {
  children: ReactNode;
  variant?: TypographyVariant;
  family?: TypographyFamily;
  weight?: TypographyWeight;
  italic?: boolean;
  style?: ThemedTextProps['style'];
};
