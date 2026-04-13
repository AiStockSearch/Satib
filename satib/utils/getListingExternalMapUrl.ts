/**
 * URL для открытия точки на внешней карте.
 * Используется Google Maps (https).
 */
export type ListingExternalMapInput = {
  latitude: number;
  longitude: number;
  /** Опционально для Google: поиск по названию (координаты надёжнее — см. реализацию). */
  placeLabel?: string;
};

export function getListingExternalMapUrl(input: ListingExternalMapInput): string {
  const lat = Number.isFinite(input.latitude) ? input.latitude : 0;
  const lng = Number.isFinite(input.longitude) ? input.longitude : 0;
  const label = (input.placeLabel ?? '').replace(/\s+/g, ' ').trim();

  const coordQuery = `${lat},${lng}`;
  const googleQuery = label.length > 0 ? `${coordQuery} ${label}` : coordQuery;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(googleQuery)}`;
}
