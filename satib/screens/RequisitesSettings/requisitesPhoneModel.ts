import { useCallback, useMemo, useState } from 'react';

import type { PhoneCountry } from '@/utils/phone';
import { digitsOnly, getPhoneCountry } from '@/utils/phone';

export type RequisitesPhoneModel = {
  countryId: PhoneCountry['id'];
  country: PhoneCountry;
  digits: string;
  setFromE164Like: (raw: string) => void;
  setCountry: (countryId: PhoneCountry['id']) => void;
  setDigits: (digits: string) => void;
};

export function useRequisitesPhoneModel(args?: {
  defaultCountryId?: PhoneCountry['id'];
  maxCountries?: PhoneCountry['id'][];
}): RequisitesPhoneModel {
  const defaultCountryId = args?.defaultCountryId ?? 'uz';
  const maxCountries = args?.maxCountries ?? ['uz', 'ru', 'kz'];

  const [countryId, setCountryId] = useState<PhoneCountry['id']>(defaultCountryId);
  const country = useMemo(() => getPhoneCountry(countryId), [countryId]);
  const [digits, setDigitsState] = useState('');

  const setDigits = useCallback(
    (value: string) => {
      const next = digitsOnly(value).slice(0, country.nationalNumberLength);
      setDigitsState(next);
    },
    [country.nationalNumberLength],
  );

  const setCountry = useCallback((nextId: PhoneCountry['id']) => {
    setCountryId(nextId);
    setDigitsState('');
  }, []);

  const setFromE164Like = useCallback(
    (raw: string) => {
      const normalized = String(raw ?? '').trim();
      const candidates = maxCountries;
      const match = candidates
        .map((id) => getPhoneCountry(id))
        .find((c) => normalized.startsWith(c.dialCode));

      if (match) {
        const rest = normalized.slice(match.dialCode.length);
        setCountryId(match.id);
        setDigitsState(digitsOnly(rest).slice(0, match.nationalNumberLength));
        return;
      }

      const fallback = getPhoneCountry(defaultCountryId);
      setCountryId(defaultCountryId);
      setDigitsState(digitsOnly(normalized).slice(0, fallback.nationalNumberLength));
    },
    [defaultCountryId, maxCountries],
  );

  return {
    countryId,
    country,
    digits,
    setFromE164Like,
    setCountry: (id) => setCountry(id),
    setDigits,
  };
}

