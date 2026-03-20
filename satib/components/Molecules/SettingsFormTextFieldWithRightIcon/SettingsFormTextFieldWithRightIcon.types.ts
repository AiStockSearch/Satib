import type React from 'react';
import type { SymbolView } from 'expo-symbols';

export type SettingsFormTextFieldWithRightIconProps = {
  label: string;
  value: string;
  placeholder?: string;
  onChangeText: (value: string) => void;
  editable?: boolean;

  inputTestID?: string;

  inputBackgroundColor?: string;
  inputTextColor?: string;
  placeholderTextColor?: string;

  labelToRowGap?: number;

  autoCorrect?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';

  rightIcon: {
    testID?: string;
    name: React.ComponentProps<typeof SymbolView>['name'];
    size: number;
    tintColor: string;
  };

};

