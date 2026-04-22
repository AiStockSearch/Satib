import type { LocationAddressParts } from '../../types';

function hasText(value: unknown): boolean {
  return String(value ?? '').trim().length > 0;
}

export function hasRequiredAddressFields(parts: LocationAddressParts): boolean {
  return hasText(parts.label);
}
