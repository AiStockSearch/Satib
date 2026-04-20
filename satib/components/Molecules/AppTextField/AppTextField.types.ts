import type { TextInputProps } from 'react-native';
import type React from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

export type AppTextFieldStatus = 'default' | 'success' | 'error';

export type AppTextFieldHandle = {
  focus: () => void;
  blur: () => void;
};

export type AppTextFieldProps = {
  label?: string;
  /** Доп. стили подписи над полем (поверх темы). */
  labelStyle?: StyleProp<TextStyle>;
  fakePlaceholder?: boolean;
  value: string;
  placeholder?: string;
  placeholderTextColor?: string;
  onChangeText: (text: string) => void;
  testID?: string;
  /** Overrides `TextInput` testID (default: `${testID}.input`). */
  inputTestID?: string;
  editable?: boolean;
  /**
   * Convenience preset for read-only picker fields.
   * When set to 'picker' it behaves like a button (no text editing) and shows a chevron.
   */
  mode?: 'default' | 'picker';
  /**
   * Если задано — поле становится "read-only picker": по нажатию вызывает onPress,
   * не пытается фокусировать TextInput.
   */
  onPress?: () => void;
  status?: AppTextFieldStatus;
  /**
   * Сообщение под полем (показывается только при status='error').
   */
  errorText?: string;
  autoFocus?: boolean;
  /**
   * Контроль выделения текста при получении фокуса.
   * Если не задано — используется дефолтное поведение компонента.
   */
  selectTextOnFocus?: boolean;
  onSubmitEditing?: TextInputProps['onSubmitEditing'];
  onFocus?: TextInputProps['onFocus'];
  onBlur?: TextInputProps['onBlur'];
  leftAccessory?: React.ReactNode;
  rightAccessory?: React.ReactNode;
  /** Style overrides for the pressable row container. */
  inputRowStyle?: StyleProp<ViewStyle>;
  /** Style overrides for the internal TextInput. */
  inputStyle?: StyleProp<TextStyle>;
  /**
   * Доп. props для TextInput (кроме value/onChangeText/editable/placeholder).
   */
  inputProps?: Omit<
    TextInputProps,
    | 'value'
    | 'onChangeText'
    | 'editable'
    | 'placeholder'
    | 'placeholderTextColor'
    | 'autoFocus'
    | 'selectTextOnFocus'
    | 'onSubmitEditing'
    | 'onFocus'
    | 'onBlur'
  >;
};

