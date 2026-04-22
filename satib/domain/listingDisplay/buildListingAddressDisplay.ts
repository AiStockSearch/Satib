import type { ListingAddressDisplay } from './types';

type BuildListingAddressDisplayInput = {
  addressRaw?: string | null;
  address?: string | null;
  locationLine?: string | null;
  city?: string | null;
  region?: string | null;
};

function normalizeAddressPart(value?: string | null): string {
  if (typeof value !== 'string') {
    return '';
  }

  return value
    .split(',')
    .map(item => item.trim())
    .filter((item, index, items) => items.lastIndexOf(item) === index)
    .join(', ')
    .trim()
    .replace(/\s*,\s*/g, ', ')
    .replace(/\s+/g, ' ');
}

export function buildListingAddressDisplay(
  input: BuildListingAddressDisplayInput
): ListingAddressDisplay {
  const address = normalizeAddressPart(input.address);
  if (address) {
    return { text: address, isFallback: false, partsUsed: ['address'] };
  }

  const addressRaw = normalizeAddressPart(input.addressRaw);
  if (addressRaw) {
    return { text: addressRaw, isFallback: false, partsUsed: ['addressRaw'] };
  }

  const locationLine = normalizeAddressPart(input.locationLine);
  if (locationLine) {
    return { text: locationLine, isFallback: false, partsUsed: ['locationLine'] };
  }

  const city = normalizeAddressPart(input.city);
  const region = normalizeAddressPart(input.region);
  if (city) {
    return { text: city, isFallback: true, partsUsed: ['cityRegion'] };
  }
  if (region) {
    return { text: region, isFallback: true, partsUsed: ['cityRegion'] };
  }

  return { text: 'Адрес не указан', isFallback: true, partsUsed: ['fallback'] };
}
