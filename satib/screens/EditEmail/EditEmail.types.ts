export type EditEmailViewProps = {
  title: string;
  onPressBack: () => void;

  emailLabel: string;
  emailValue: string;
  emailPlaceholder: string;
  onChangeEmail: (value: string) => void;
  emailEditable: boolean;
  emailStatus: 'default' | 'success' | 'error';
  emailErrorText?: string;

  onPressSave: () => void;
  saveLabel: string;
  saveDisabled: boolean;
  saveLoading: boolean;
};

