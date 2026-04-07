/**
 * Контракт порта адреса (подсказки по строке, reverse geocode) для шага карты/локации мастера.
 * Реализации: мок в `mockAddressSearchPort`, позже — HTTP к бэкенду или Yandex.
 *
 * @see memory-bank/rfc/rfc-listing-wizard-address-map-2026-04-05.md (Data Contracts)
 */

export type AddressComponentKind =
  | 'country'
  | 'region'
  | 'locality'
  | 'street'
  | 'house'
  | 'other';

export type AddressSearchSuggestion = {
  id: string;
  primaryText: string;
  secondaryText?: string;
  kind: AddressComponentKind;
  sortRank: number;
  position: { latitude: number; longitude: number };
  formattedLabel: string;
};

export type ReverseGeocodeResult = {
  formattedLabel: string;
  position: { latitude: number; longitude: number };
};

export type AddressSearchPort = {
  searchSuggestions(query: string, signal?: AbortSignal): Promise<AddressSearchSuggestion[]>;
  reverseGeocode(
    latitude: number,
    longitude: number,
    signal?: AbortSignal,
  ): Promise<ReverseGeocodeResult | null>;
};
