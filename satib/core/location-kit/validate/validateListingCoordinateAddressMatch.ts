type ListingLocationLike = {
  addressLabel: string;
  latitude: number | null;
  longitude: number | null;
  countryCode?: string;
  districtName?: string;
  cityName?: string;
  street?: string;
  houseNumber?: string;
  postalCode?: string;
};

type ValidationErrorKey =
  | 'empty_label'
  | 'missing_coordinates'
  | 'invalid_coordinates'
  | 'missing_required_fields'
  | 'house_mismatch';

export type ValidateListingCoordinateAddressMatchResult =
  | { ok: true }
  | { ok: false; errorKey: ValidationErrorKey; missingFields?: string[] };

export type ValidateListingCoordinateAddressMatchOptions = {
  requireFullAddress?: boolean;
};

function hasText(value: unknown): boolean {
  return String(value ?? '').trim().length > 0;
}

function extractHouseToken(raw: string): string | null {
  const normalized = raw.trim().replace(/\s+/g, ' ');
  if (!normalized) return null;
  const patterns = [/\b(?:д\.?|дом)\s*([0-9a-zа-я\-\/]+)\b/i, /\b([0-9]+[a-zа-я]?(?:[-\/][0-9a-zа-я]+)?)\b/i];
  for (const p of patterns) {
    const m = normalized.match(p);
    if (m?.[1]) return m[1].toLowerCase();
  }
  return null;
}

export function validateListingCoordinateAddressMatch(
  value: ListingLocationLike,
  options?: ValidateListingCoordinateAddressMatchOptions,
): ValidateListingCoordinateAddressMatchResult {
  const label = String(value.addressLabel ?? '').trim();
  if (!label && options?.requireFullAddress) {
    return { ok: false, errorKey: 'empty_label' };
  }

  if (value.latitude == null || value.longitude == null) {
    return { ok: false, errorKey: 'missing_coordinates' };
  }
  if (!Number.isFinite(value.latitude) || !Number.isFinite(value.longitude)) {
    return { ok: false, errorKey: 'invalid_coordinates' };
  }

  if (options?.requireFullAddress) {
    const required: Array<keyof ListingLocationLike> = [
      'countryCode',
      'districtName',
      'cityName',
      'street',
      'houseNumber',
      'postalCode',
    ];
    const missing = required.filter((k) => !hasText(value[k]));
    if (missing.length > 0) {
      return {
        ok: false,
        errorKey: 'missing_required_fields',
        missingFields: missing.map(String),
      };
    }
  }

  const houseFromLabel = extractHouseToken(label);
  if (houseFromLabel) {
    const house = String(value.houseNumber ?? '').trim().toLowerCase();
    // В relaxed-режиме (publish flow) не блокируем публикацию по house-mismatch:
    // у reverse/geocode нередко расходятся house tokens между строкой адреса и structured house.
    if (!options?.requireFullAddress) {
      return { ok: true };
    }
    if (!house || house !== houseFromLabel) {
      return { ok: false, errorKey: 'house_mismatch' };
    }
  }

  return { ok: true };
}
