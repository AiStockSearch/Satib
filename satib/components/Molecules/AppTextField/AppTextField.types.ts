import type { TextInputProps } from 'react-native';

export type AppTextFieldStatus = 'default' | 'success' | 'error';

export type AppTextFieldHandle = {
  focus: () => void;
  blur: () => void;
};

export type AppTextFieldProps = {
  label: string;
  value: string;
  placeholder?: string;
  onChangeText: (text: string) => void;
  testID?: string;
  editable?: boolean;
  status?: AppTextFieldStatus;
  /**
   * Сообщение под полем (показывается только при status='error').
   */
  errorText?: string;
  autoFocus?: boolean;
  onSubmitEditing?: TextInputProps['onSubmitEditing'];
  onFocus?: TextInputProps['onFocus'];
  onBlur?: TextInputProps['onBlur'];
  /**
   * Доп. props для TextInput (кроме value/onChangeText/editable/placeholder).
   */
  inputProps?: Omit<
    TextInputProps,
    'value' | 'onChangeText' | 'editable' | 'placeholder' | 'autoFocus' | 'onSubmitEditing' | 'onFocus' | 'onBlur'
  >;
};

