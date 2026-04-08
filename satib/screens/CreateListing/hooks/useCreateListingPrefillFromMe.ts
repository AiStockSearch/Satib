import { useEffect, useRef } from 'react';

import { useUserMeQuery } from '@/api/users';
import { digitsOnly, getPhoneCountry } from '@/utils/phone';

import type { ListingWizardState } from '@/features/listing-wizard';

type WizardHydrateAction = {
  type: 'WIZARD_HYDRATE';
  payload: {
    contacts: ListingWizardState['draft']['contacts'];
  };
};

export function useCreateListingPrefillFromMe(
  draftContacts: ListingWizardState['draft']['contacts'],
  dispatch: (action: WizardHydrateAction) => void,
) {
  const meQuery = useUserMeQuery({ enabled: true });
  const didPrefillContactsFromMeRef = useRef(false);

  useEffect(() => {
    if (didPrefillContactsFromMeRef.current) return;

    // Предзаполняем только когда пользователь ещё ничего не вводил.
    const hasAnyValue =
      draftContacts.name.trim().length > 0 ||
      draftContacts.email.trim().length > 0 ||
      digitsOnly(draftContacts.phone.nationalDigits).length > 0;
    if (hasAnyValue) {
      didPrefillContactsFromMeRef.current = true;
      return;
    }

    const me = meQuery.data;
    if (!me) return;

    const rawPhone = String(me.phone ?? '');
    const phoneDigitsAll = digitsOnly(rawPhone);

    let phoneCountryId: 'uz' | 'ru' | 'kz' = 'uz';
    if (rawPhone.startsWith('+998') || phoneDigitsAll.startsWith('998')) phoneCountryId = 'uz';
    else if (rawPhone.startsWith('+7') || phoneDigitsAll.startsWith('7')) phoneCountryId = 'ru';

    const country = getPhoneCountry(phoneCountryId);
    const nationalDigits =
      phoneCountryId === 'uz' && phoneDigitsAll.startsWith('998')
        ? phoneDigitsAll.slice(3, 3 + country.nationalNumberLength)
        : phoneDigitsAll.startsWith('7')
          ? phoneDigitsAll.slice(1, 1 + country.nationalNumberLength)
          : phoneDigitsAll.slice(0, country.nationalNumberLength);

    dispatch({
      type: 'WIZARD_HYDRATE',
      payload: {
        contacts: {
          type: draftContacts.type,
          name: (me.name ?? '').trim(),
          email: (me.email ?? '').trim(),
          realtyHelpEnabled: draftContacts.realtyHelpEnabled,
          phone: {
            countryId: phoneCountryId,
            nationalDigits,
          },
        },
      },
    });
    didPrefillContactsFromMeRef.current = true;
  }, [dispatch, draftContacts, meQuery.data]);
}

