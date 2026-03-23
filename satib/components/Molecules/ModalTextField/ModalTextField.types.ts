import type { TextInputProps } from 'react-native';

export type ModalTextFieldProps = {
  label?: string;
  value: string;
  placeholder?: string;
  onChangeText: (value: string) => void;
  multiline?: boolean;
  numberOfLines?: number;
  maxLength?: number;
  testID?: string;
  inputProps?: Omit<TextInputProps, 'value' | 'onChangeText' | 'placeholder' | 'multiline' | 'numberOfLines' | 'maxLength'>;
};
