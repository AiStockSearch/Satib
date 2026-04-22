import type { LocationAddressParts } from '../../types';
import type { OsmReverseGeocodeRow } from '../osmReverse';
import type { YandexGeocodeHit } from '../yandexGeocode';

export function toLocationAddressFromYandex(hit: YandexGeocodeHit): LocationAddressParts | null {
  if (!hit.displayName) {
    return null;
  }
  return {
    label: hit.displayName,
    countryCode: hit.countryCode || undefined,
    cityName: hit.cityName || undefined,
    regionName: hit.regionName || undefined,
    districtName: hit.districtName || undefined,
    postalCode: hit.postalCode || undefined,
    street: hit.street || undefined,
    houseNumber: hit.houseNumber || undefined,
    provider: 'yandex',
    coordinateOnly: false,
  };
}

export function toLocationAddressFromOsm(row: OsmReverseGeocodeRow): LocationAddressParts | null {
  if (!row.label) {
    return null;
  }
  return {
    label: row.label,
    countryCode: row.countryCode || undefined,
    cityName: row.cityName || undefined,
    regionName: row.regionName || undefined,
    districtName: row.districtName || undefined,
    postalCode: row.postalCode || undefined,
    street: row.street || undefined,
    houseNumber: row.houseNumber || undefined,
    provider: 'osm',
    coordinateOnly: false,
  };
}
