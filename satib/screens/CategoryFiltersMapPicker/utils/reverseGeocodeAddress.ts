export type ReverseGeocodeAddressLike = {
  city?: string | null;
  district?: string | null;
  street?: string | null;
  name?: string | null;
  postalCode?: string | null;
  region?: string | null;
  country?: string | null;
};

export type MapAddressSegmentKind =
  | 'city'
  | 'district'
  | 'street'
  | 'house'
  | 'postalCode'
  | 'region'
  | 'country';

export type MapAddressSegment = {
  kind: MapAddressSegmentKind;
  value: string;
};

function normalizeSegmentValue(value: string): string {
  return value.trim().toLowerCase();
}

function pushSegment(
  list: MapAddressSegment[],
  seen: Set<string>,
  kind: MapAddressSegmentKind,
  rawValue: string | null | undefined
) {
  const value = String(rawValue ?? '').trim();
  if (!value) return;
  const normalized = normalizeSegmentValue(value);
  if (seen.has(normalized)) return;
  seen.add(normalized);
  list.push({ kind, value });
}

export function buildReverseGeocodeAddressSegments(
  address: ReverseGeocodeAddressLike
): ReadonlyArray<MapAddressSegment> {
  const segments: MapAddressSegment[] = [];
  const seen = new Set<string>();

  pushSegment(segments, seen, 'city', address.city);
  pushSegment(segments, seen, 'district', address.district);
  pushSegment(segments, seen, 'street', address.street);
  pushSegment(segments, seen, 'house', address.name);
  pushSegment(segments, seen, 'postalCode', address.postalCode);
  pushSegment(segments, seen, 'region', address.region);
  pushSegment(segments, seen, 'country', address.country);

  return segments;
}

export function formatReverseGeocodeAddressLabel(address: ReverseGeocodeAddressLike): string {
  const segments = buildReverseGeocodeAddressSegments(address);
  return segments.map((segment) => segment.value).join(', ');
}
