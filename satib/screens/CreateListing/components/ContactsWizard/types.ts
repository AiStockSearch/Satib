export type ContactsWizardCopy = {
  nameLabel: string;
  namePlaceholder: string;

  emailLabel: string;
  emailPlaceholder: string;

  phoneLabel: string;
};

export type ContactsWizardProps = {
  name: string;
  email: string;
  phoneCountryId: 'uz' | 'ru' | 'kz';
  phoneDigits: string;

  onChangeName: (v: string) => void;
  onChangeEmail: (v: string) => void;

  copy: ContactsWizardCopy;
  testIDPrefix?: string;
};

