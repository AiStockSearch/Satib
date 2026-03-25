import type { PhoneCountry } from '@/utils/phone';

export type PhoneFieldProps = {
  label: string;
  country: PhoneCountry;
  digits: string;
  onChangeDigits: (rawNationalDigits: string) => void;
  onPressCountry: () => void;
  testIDPrefix?: string;
  errorMessage?: string | null;
};

