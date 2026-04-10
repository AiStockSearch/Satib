import { isCoordinateInBounds, type MapLatLngBounds } from '@/core/maps/fabric';

export type MapPickerListing = {
  id: string;
  city: string;
  district: string;
  latitude: number;
  longitude: number;
  title: string;
  priceLabel: string;
  currencySymbol: string;
  address: string;
};

export const MAP_PICKER_CITIES: ReadonlyArray<string> = [];

export const MAP_PICKER_DISTRICTS_BY_CITY: Readonly<Record<string, ReadonlyArray<string>>> = {};

export const MAP_PICKER_CITY_VIEW_BOUNDS: Partial<Record<string, MapLatLngBounds>> = {};

export const MAP_PICKER_LISTINGS: ReadonlyArray<MapPickerListing> = [];

export function tryMatchCityByCoordinates(latitude: number, longitude: number): string | null {
  for (const [city, box] of Object.entries(MAP_PICKER_CITY_VIEW_BOUNDS)) {
    if (box && isCoordinateInBounds(latitude, longitude, box)) {
      return city;
    }
  }
  return null;
}

export function filterListingsByBounds(
  bounds: MapLatLngBounds | null,
  listings: ReadonlyArray<MapPickerListing>
): ReadonlyArray<MapPickerListing> {
  if (!bounds) {
    return listings;
  }
  return listings.filter((listing) => isCoordinateInBounds(listing.latitude, listing.longitude, bounds));
}

export function filterListingsByQuery(
  query: string,
  listings: ReadonlyArray<MapPickerListing>
): ReadonlyArray<MapPickerListing> {
  const q = query.trim().toLowerCase();
  if (q.length === 0) {
    return listings;
  }
  return listings.filter((listing) => {
    return (
      listing.title.toLowerCase().includes(q) ||
      listing.address.toLowerCase().includes(q) ||
      listing.city.toLowerCase().includes(q) ||
      listing.district.toLowerCase().includes(q)
    );
  });
}

export function filterListingsByLocation(
  city: string,
  district: string,
  listings: ReadonlyArray<MapPickerListing>
): ReadonlyArray<MapPickerListing> {
  return listings.filter((listing) => {
    if (city.trim().length > 0 && listing.city !== city) {
      return false;
    }
    if (district.trim().length > 0 && district !== 'Все районы' && listing.district !== district) {
      return false;
    }
    return true;
  });
}
