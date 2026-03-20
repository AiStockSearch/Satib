export type SettingsFormTextFieldProps = {
  label: string;
  value: string;
  placeholder?: string;
  onChangeText: (value: string) => void;
  editable?: boolean;
  testID?: string;

  inputBackgroundColor?: string;
  inputTextColor?: string;
  placeholderTextColor?: string;

  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  labelMarginBottom?: number;
};

