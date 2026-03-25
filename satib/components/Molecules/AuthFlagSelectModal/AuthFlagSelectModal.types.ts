export type AuthCountryOption = {
  id: 'uz' | 'ru' | 'kz';
  title: string;
  dialCode: string;
  lang: 'uz' | 'ru';
  flagEmoji: string;
};

export type AuthFlagSelectModalProps = {
  visible: boolean;
  selectedId: AuthCountryOption['id'];
  onClose: () => void;
  onSelect: (next: AuthCountryOption) => void;
  testIDPrefix?: string;
};

