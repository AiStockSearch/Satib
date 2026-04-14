import type { Coordinates } from 'react-native-maps';

/** Region deltas for read-only marketing map preview (`react-native-maps` на iOS), ~city zoom. */
export const MARKETING_MAP_GOOGLE_PREVIEW_LATITUDE_DELTA = 0.055;
export const MARKETING_MAP_GOOGLE_PREVIEW_LONGITUDE_DELTA = 0.055;

/**
 * Demo map center until API provides coordinates (caption currently «Москва • Россия»).
 * Replace with server-driven values when contract is available.
 */
export const MARKETING_MAP_DEMO_MOSCOW_CENTER = {
  latitude: 55.755826,
  longitude: 37.6172968,
} as const;

/** Две демо-точки для read-only карты «Наши офисы» (пока нет API). */
export type MarketingMapOfficeMarker = Coordinates & { readonly address: string };

export const MARKETING_MAP_OFFICE_MARKERS: readonly MarketingMapOfficeMarker[] = [
  {
    latitude: 55.744551,
    longitude: 37.633571,
    address: '105082, г. Москва, Спартаковская площадь, д. 16/15, стр. 6',
  },
  {
    latitude: 55.776527,
    longitude: 37.679403,
    address: '115035, г. Москва, Овчинниковская набережная, д. 18/1, стр. 2',
  },
];

/** Пресет `animateToRegion` для превью маркетинговой карты (можно передать в `animateReactNativeMapToCoordinate`). */
export const MARKETING_MAP_PREVIEW_ANIMATE_REGION = {
  latitudeDelta: 0.005,
  longitudeDelta: 0.005,
  durationMs: 220,
} as const;

/** Отступы для `fitToCoordinates`: логический dp — на вызове оборачивать в `vs()`. */
export const MARKETING_MAP_PREVIEW_FIT_EDGE_PADDING_DP = 100;
