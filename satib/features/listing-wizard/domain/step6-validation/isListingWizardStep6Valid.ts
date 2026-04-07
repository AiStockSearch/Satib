import { digitsOnly, getPhoneCountry } from '@/utils/phone';

import type { ListingWizardContactsDraft } from '../../model/listingWizardState';

function isEmailLike(input: string): boolean {
  const v = input.trim().toLowerCase();
  if (v.length === 0) return true;
  // Practical minimal email validation; backend should validate fully.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export function isListingWizardStep6Valid(contacts: ListingWizardContactsDraft): boolean {
  const nameOk = contacts.name.trim().length > 0;
  if (!nameOk) return false;

  const emailOk = isEmailLike(contacts.email);
  if (!emailOk) return false;

  const country = getPhoneCountry(contacts.phone.countryId);
  const digits = digitsOnly(contacts.phone.nationalDigits);
  return digits.length === country.nationalNumberLength;
}

