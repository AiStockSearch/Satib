import type { AuthCountryOption } from '@/components/Molecules/AuthFlagSelectModal';

export type EditContactsViewProps = {
  screenBg: string;
  title: string;
  onPressBack: () => void;

  nameLabel: string;
  nameValue: string;
  namePlaceholder: string;
  onChangeName: (value: string) => void;
  nameStatus: 'default' | 'success' | 'error';
  nameErrorText?: string;

  locationLabel: string;
  locationValue: string;
  locationPlaceholder: string;
  onPressLocation: () => void;
  locationStatus: 'default' | 'success' | 'error';
  locationErrorText?: string;

  phoneLabel: string;
  phoneCountryId: AuthCountryOption['id'];
  phoneDigits: string;
  onChangePhoneDigits: (value: string) => void;
  onPressPhoneCountry: () => void;
  phoneEditable: boolean;

  onPressSave: () => void;
  saveLabel: string;
  saveDisabled: boolean;
  saveLoading: boolean;
};

