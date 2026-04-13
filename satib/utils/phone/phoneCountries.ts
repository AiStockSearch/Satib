export type PhoneCountry = {
  id: 'uz' | 'ru' | 'kz' | 'tj';
  title: string;
  flagEmoji: string;
  dialCode: string; // e.g. +998
  /** Language tag for registration endpoints. */
  lang: 'uz' | 'ru';
  /** Digits count after dial code. */
  nationalNumberLength: number;
  /** Mask example placeholder like "+998 (XX) XXX-XX-XX". */
  placeholder: string;
};

export const PHONE_COUNTRIES: PhoneCountry[] = [
  {
    id: 'uz',
    title: 'Узбекистан',
    flagEmoji: '🇺🇿',
    dialCode: '+998',
    lang: 'ru',
    nationalNumberLength: 9,
    placeholder: '+998 (XX) XXX-XX-XX',
  },
  {
    id: 'ru',
    title: 'Россия',
    flagEmoji: '🇷🇺',
    dialCode: '+7',
    lang: 'ru',
    nationalNumberLength: 10,
    placeholder: '+7 (XXX) XXX-XX-XX',
  },
  {
    id: 'kz',
    title: 'Казахстан',
    flagEmoji: '🇰🇿',
    dialCode: '+7',
    lang: 'ru',
    nationalNumberLength: 10,
    placeholder: '+7 (XXX) XXX-XX-XX',
  },
  {
    id: 'tj',
    title: 'Таджикистан',
    flagEmoji: '🇹🇯',
    dialCode: '+992',
    lang: 'ru',
    nationalNumberLength: 9,
    placeholder: '+992 (XX) XXX-XX-XX',
  },
];

export function getPhoneCountry(id: PhoneCountry['id']): PhoneCountry {
  return PHONE_COUNTRIES.find((x) => x.id === id) ?? PHONE_COUNTRIES[0]!;
}

