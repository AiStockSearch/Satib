export type EditEmailViewProps = {
  screenBg: string;
  title: string;
  onPressBack: () => void;

  emailLabel: string;
  emailValue: string;
  onChangeEmail: (value: string) => void;

  onPressSave: () => void;
  saveLabel: string;
};

