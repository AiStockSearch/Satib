export type BoundingBox = {
  ne_lat: number;
  ne_lng: number;
  sw_lat: number;
  sw_lng: number;
};

export type BoundingBoxClampLimits = {
  maxLatDelta: number;
  maxLngDelta: number;
};

const DEFAULT_SERIALIZE_PRECISION = 5;

export function serializeBoundingBox(
  bbox: BoundingBox,
  precision = DEFAULT_SERIALIZE_PRECISION,
): string {
  return `${bbox.ne_lat.toFixed(precision)}:${bbox.ne_lng.toFixed(precision)}:${bbox.sw_lat.toFixed(precision)}:${bbox.sw_lng.toFixed(precision)}`;
}

export function areBoundingBoxesEquivalent(
  left: BoundingBox,
  right: BoundingBox,
  epsilon: number,
): boolean {
  const threshold = Math.max(0, epsilon);

  return (
    Math.abs(left.ne_lat - right.ne_lat) <= threshold &&
    Math.abs(left.ne_lng - right.ne_lng) <= threshold &&
    Math.abs(left.sw_lat - right.sw_lat) <= threshold &&
    Math.abs(left.sw_lng - right.sw_lng) <= threshold
  );
}

export function clampBoundingBoxToLimits(
  bbox: BoundingBox,
  limits: BoundingBoxClampLimits,
): BoundingBox {
  const latCenter = (bbox.ne_lat + bbox.sw_lat) / 2;
  const lngCenter = (bbox.ne_lng + bbox.sw_lng) / 2;
  const latDelta = Math.max(0, bbox.ne_lat - bbox.sw_lat);
  const lngDelta = Math.max(0, bbox.ne_lng - bbox.sw_lng);
  const maxLatHalf = Math.max(0, limits.maxLatDelta) / 2;
  const maxLngHalf = Math.max(0, limits.maxLngDelta) / 2;
  const clampedLatHalf = Math.min(latDelta / 2, maxLatHalf);
  const clampedLngHalf = Math.min(lngDelta / 2, maxLngHalf);

  return {
    ne_lat: latCenter + clampedLatHalf,
    ne_lng: lngCenter + clampedLngHalf,
    sw_lat: latCenter - clampedLatHalf,
    sw_lng: lngCenter - clampedLngHalf,
  };
}
