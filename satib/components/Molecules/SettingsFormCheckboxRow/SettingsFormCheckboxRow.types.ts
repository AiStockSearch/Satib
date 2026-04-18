export type SettingsFormCheckboxRowProps = {
  label: string;
  checked: boolean;
  onToggle: () => void;
  testID?: string;
  checkedColor?: string;
  borderColor?: string;
  controlType?: 'checkbox' | 'radio';
  disabled?: boolean;
};

