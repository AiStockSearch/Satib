import type { CtaButtonVariant } from '@/components/Molecules/CtaButton/CtaButton.types';
import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import type { SymbolView } from 'expo-symbols';

export type AppEmptyStateMode = 'empty' | 'loading' | 'error';

export type AppEmptyStateAction = {
  label: string;
  onPress: () => void;
  testID?: string;
  variant?: CtaButtonVariant;
};

export type AppEmptyStateProps = {
  title: string;
  subtitle: string;
  mode?: AppEmptyStateMode;
  testID?: string;
  icon?: React.ComponentProps<typeof SymbolView>['name'];
  illustration?: ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  action?: AppEmptyStateAction;
};
