import type { LocationGeocodedAddress } from 'expo-location';

export type ExpoReverseGeocodeFields = {
  label: string;
  cityName: string;
  regionName: string;
  countryCode: string;
};

/** Склейка полей expo reverse geocode в одну подпись + город/регион (как useListingWizardStep1). */
export function formatExpoLocationGeocode(address: LocationGeocodedAddress): ExpoReverseGeocodeFields {
  const parts = [
    address.city,
    address.district,
    address.street,
    address.name,
    address.postalCode,
    address.region,
    address.country,
  ]
    .map((x) => String(x ?? '').trim())
    .filter((x) => x.length > 0);

  const deduped: string[] = [];
  for (const p of parts) {
    if (deduped[deduped.length - 1] === p) continue;
    deduped.push(p);
  }
  return {
    label: deduped.join(', '),
    cityName: String(address.city ?? '').trim(),
    regionName: String(address.region ?? '').trim(),
    countryCode: String(address.isoCountryCode ?? '').trim().toUpperCase(),
  };
}
