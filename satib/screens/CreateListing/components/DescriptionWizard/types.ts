export type DescriptionWizardCopy = {
  placeholder: string;
  minLengthHint: string;
  countText: (n: number) => string;
};

export type DescriptionWizardProps = {
  description: string;
  minLen: number;
  maxLen: number;
  onDescriptionChange: (next: string) => void;
  copy: DescriptionWizardCopy;
};

export type DescriptionWizardViewStyles = {
  root: object;
  fieldWrap: object;
  input: object;
  helperRow: object;
  helperText: object;
  counterText: object;
};

export type DescriptionWizardViewProps = {
  description: string;
  minLen: number;
  copy: DescriptionWizardCopy;
  styles: DescriptionWizardViewStyles;
  placeholderTextColor: string;
  onChangeText: (v: string) => void;
};

