import type { PhoneCountry } from './phoneCountries';

export function digitsOnly(input: string): string {
  return input.replace(/\D/g, '');
}

export function isPhoneComplete(rawNationalDigits: string, country: PhoneCountry): boolean {
  return digitsOnly(rawNationalDigits).length === country.nationalNumberLength;
}

export function getNationalPlaceholder(country: PhoneCountry): string {
  // "+998 (XX) XXX-XX-XX" -> "(XX) XXX-XX-XX"
  return country.placeholder.replace(/^\+\d+\s*/, '').trim();
}

