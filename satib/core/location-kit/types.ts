export type LocationAddressProvider = 'backend' | 'yandex' | 'osm' | 'expo' | 'fallback';

export type GeoPoint = {
  lat: number;
  lng: number;
};

export type LocationAddressParts = {
  label: string;
  cityName?: string;
  regionName?: string;
  districtName?: string;
  postalCode?: string;
  street?: string;
  houseNumber?: string;
  countryCode?: string;
  provider: LocationAddressProvider;
  /** true только для финального fallback «Точка: lat, lng» (без OSM/Expo/heuristic адреса). */
  coordinateOnly?: boolean;
};

export type ResolveAddressFromLatLngOptions = {
  signal?: AbortSignal;
  /** Nominatim accept-language, по умолчанию `ru` (как в useListingWizardStep1). */
  acceptLanguage?: string;
  correlationId?: string;
  /**
   * После неуспеха Expo: локальная эвристика (например tryMatchCityByCoordinates в map picker).
   * Возвращает только «город/подпись»; дальше kit соберёт label.
   */
  localHeuristic?: (latitude: number, longitude: number) => string | null;
  /** Строка для «Точка: …» без Lingui внутри kit; i18n задаёт caller. */
  coordinateFallbackPointLabel?: string;
};
