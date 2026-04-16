import type { AppTextFieldProps } from '@/components/Molecules/AppTextField/AppTextField.types';

export type ActionModalTextInputSheetScreenProps = {
  visible: boolean;
  title: string;
  closeLabel: string;
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (v: string) => void;
  primaryLabel: string;
  secondaryLabel: string;
  onPrimaryPress: () => void;
  onSecondaryPress: () => void;
  testIDPrefix: string;
  keyboardType?: NonNullable<AppTextFieldProps['inputProps']>['keyboardType'];
  inputStatus?: AppTextFieldProps['status'];
  inputErrorText?: string;
};

export type ActionModalTextInputSheetProps = Omit<ActionModalTextInputSheetScreenProps, 'testIDPrefix'> & {
  testIDPrefix?: string;
};

