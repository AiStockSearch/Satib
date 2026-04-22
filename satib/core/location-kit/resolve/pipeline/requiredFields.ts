import type { LocationAddressParts } from '../../types';

function hasText(value: unknown): boolean {
  return String(value ?? '').trim().length > 0;
}

export function hasRequiredAddressFields(parts: LocationAddressParts): boolean {
  return (
    hasText(parts.countryCode) &&
    hasText(parts.districtName) &&
    hasText(parts.cityName) &&
    hasText(parts.street) &&
    hasText(parts.houseNumber) &&
    hasText(parts.postalCode)
  );
}
