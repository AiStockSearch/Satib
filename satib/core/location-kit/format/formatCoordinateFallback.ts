export function formatCoordinateFallbackLabel(
  latitude: number,
  longitude: number,
  pointLabel: string,
): string {
  return `${pointLabel}: ${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
}
