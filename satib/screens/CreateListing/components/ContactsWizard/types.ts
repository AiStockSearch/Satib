import type { ListingWizardContactType } from '@/features/listing-wizard';

export type ContactsWizardCopy = {
  privateTabLabel: string;
  businessTabLabel: string;

  nameLabel: string;
  namePlaceholder: string;

  emailLabel: string;
  emailPlaceholder: string;

  phoneLabel: string;

  realtyHelpTitle: string;
  realtyHelpDescription: string;
};

export type ContactsWizardProps = {
  contactType: ListingWizardContactType;
  name: string;
  email: string;
  phoneCountryId: 'uz' | 'ru' | 'kz';
  phoneDigits: string;
  realtyHelpEnabled: boolean;

  onChangeContactType: (next: ListingWizardContactType) => void;
  onChangeName: (v: string) => void;
  onChangeEmail: (v: string) => void;
  onChangePhoneDigits: (v: string) => void;
  onChangePhoneCountryId: (next: 'uz' | 'ru' | 'kz') => void;
  onToggleRealtyHelp: (next: boolean) => void;

  copy: ContactsWizardCopy;
  testIDPrefix?: string;
};

