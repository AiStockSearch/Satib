import type React from 'react';
import type { SymbolView } from 'expo-symbols';

export type SettingsFormSelectRowProps = {
  label: string;
  value: string;
  placeholder?: string;
  onPress: () => void;
  testID?: string;

  containerBackgroundColor?: string;
  valueTextColor?: string;
  chevronTintColor?: string;
  labelMarginBottom?: number;

  chevronName?: React.ComponentProps<typeof SymbolView>['name'];
  chevronSize?: number;
  chevronRotateDeg?: string;
};

