import type { PhoneCountry } from '@/utils/phone';
import type React from 'react';
import type { TextInput, TextInputProps } from 'react-native';

export type PhoneFieldProps = {
  label: string;
  country: PhoneCountry;
  digits: string;
  onChangeDigits: (rawNationalDigits: string) => void;
  onPressCountry?: () => void;
  testIDPrefix?: string;
  errorMessage?: string | null;
  placeholderOverride?: string;
  editable?: boolean;
  inputRef?: React.Ref<TextInput>;
  onFocusInput?: TextInputProps['onFocus'];
  onBlurInput?: TextInputProps['onBlur'];
  onSubmitEditing?: TextInputProps['onSubmitEditing'];
  returnKeyType?: TextInputProps['returnKeyType'];
};

