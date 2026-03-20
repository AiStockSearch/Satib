export type RequisitesSettingsViewProps = {
  screenBg: string;
  title: string;
  onPressBack: () => void;

  companyNameLabel: string;
  companyNameValue: string;
  companyNamePlaceholder: string;
  onChangeCompanyName: (value: string) => void;

  legalAddressLabel: string;
  legalAddressValue: string;
  legalAddressPlaceholder: string;
  onChangeLegalAddress: (value: string) => void;

  indexLabel: string;
  indexValue: string;
  indexPlaceholder: string;
  onChangeIndex: (value: string) => void;

  cityRegionLabel: string;
  cityRegionValue: string;
  cityRegionPlaceholder: string;
  onPressCityRegion: () => void;

  egghulLabel: string;
  egghulValue: string;
  egghulPlaceholder: string;
  onChangeEgghul: (value: string) => void;

  vatPayerLabel: string;
  vatPayerChecked: boolean;
  onToggleVatPayer: () => void;

  innLabel: string;
  innValue: string;
  innPlaceholder: string;
  onChangeInn: (value: string) => void;

  contactPersonLabel: string;
  contactPersonValue: string;
  contactPersonPlaceholder: string;
  onChangeContactPerson: (value: string) => void;

  phoneLabel: string;
  phoneValue: string;

  emailLabel: string;
  emailValue: string;
  emailPlaceholder: string;
  onChangeEmail: (value: string) => void;

  saveLabel: string;
  onPressSave: () => void;
};

