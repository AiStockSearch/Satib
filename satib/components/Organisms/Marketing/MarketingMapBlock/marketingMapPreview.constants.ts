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
