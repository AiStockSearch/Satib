/**
 * Whether marketing screens should show the native map preview (`react-native-maps`).
 * Does not require Yandex MapKit; Google provider is used on Android per app conventions.
 */
export function useMarketingMapPreview(): boolean {
  return true;
}
