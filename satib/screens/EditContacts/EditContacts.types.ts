export type EditContactsViewProps = {
  screenBg: string;
  title: string;
  onPressBack: () => void;

  nameLabel: string;
  nameValue: string;
  onChangeName: (value: string) => void;

  locationLabel: string;
  locationValue: string;
  onPressLocation: () => void;

  phoneLabel: string;
  phoneValue: string;

  onPressSave: () => void;
  saveLabel: string;
};

