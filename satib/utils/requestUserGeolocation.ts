import * as Location from 'expo-location';

export type RequestUserGeolocationResult =
  | { ok: true; latitude: number; longitude: number }
  | { ok: false; reason: 'permission_denied' | 'service_disabled' | 'unavailable' };

export async function requestUserGeolocation(): Promise<RequestUserGeolocationResult> {
  const servicesEnabled = await Location.hasServicesEnabledAsync();
  if (!servicesEnabled) {
    return { ok: false, reason: 'service_disabled' };
  }
  const perm = await Location.requestForegroundPermissionsAsync();
  if (perm.status !== Location.PermissionStatus.GRANTED) {
    return { ok: false, reason: 'permission_denied' };
  }
  try {
    const pos = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });
    return {
      ok: true,
      latitude: pos.coords.latitude,
      longitude: pos.coords.longitude,
    };
  } catch {
    return { ok: false, reason: 'unavailable' };
  }
}
