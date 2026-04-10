type ParsedCoordinates =
  | { ok: true; latitude: number; longitude: number }
  | { ok: false };

function isLatitudeInRange(value: number): boolean {
  return value >= -90 && value <= 90;
}

function isLongitudeInRange(value: number): boolean {
  return value >= -180 && value <= 180;
}

export function parseMapPickerCoordinates(lat: string, lng: string): ParsedCoordinates {
  const latitude = Number(lat);
  const longitude = Number(lng);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return { ok: false };
  }
  if (!isLatitudeInRange(latitude) || !isLongitudeInRange(longitude)) {
    return { ok: false };
  }
  return { ok: true, latitude, longitude };
}
