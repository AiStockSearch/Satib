import type { MapReverseGeocodeResult } from '@/core/maps/fabric/geocoding.types';

import type { LocationAddressParts } from '../types';

export function toMapReverseGeocodeResult(parts: LocationAddressParts): MapReverseGeocodeResult {
  return {
    addressLabel: parts.label,
    city: parts.cityName,
    district: undefined,
    countryCode: parts.countryCode,
  };
}
