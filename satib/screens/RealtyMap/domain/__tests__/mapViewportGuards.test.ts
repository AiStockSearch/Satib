import {
  areBoundingBoxesEquivalent,
  clampBoundingBoxToLimits,
  serializeBoundingBox,
  type BoundingBox,
} from '../mapViewportGuards';

describe('mapViewportGuards', () => {
  const baseBBox: BoundingBox = {
    ne_lat: 41.5123456,
    ne_lng: 69.4123456,
    sw_lat: 41.1123456,
    sw_lng: 69.0123456,
  };

  it('serializeBoundingBox produces deterministic normalized key', () => {
    expect(serializeBoundingBox(baseBBox)).toBe('41.51235:69.41235:41.11235:69.01235');
  });

  it('areBoundingBoxesEquivalent respects epsilon tolerance', () => {
    const near: BoundingBox = {
      ne_lat: baseBBox.ne_lat + 0.0004,
      ne_lng: baseBBox.ne_lng - 0.0004,
      sw_lat: baseBBox.sw_lat + 0.0004,
      sw_lng: baseBBox.sw_lng - 0.0004,
    };
    const far: BoundingBox = {
      ne_lat: baseBBox.ne_lat + 0.002,
      ne_lng: baseBBox.ne_lng,
      sw_lat: baseBBox.sw_lat,
      sw_lng: baseBBox.sw_lng,
    };

    expect(areBoundingBoxesEquivalent(baseBBox, near, 0.001)).toBe(true);
    expect(areBoundingBoxesEquivalent(baseBBox, far, 0.001)).toBe(false);
  });

  it('clampBoundingBoxToLimits constrains oversized bbox around center', () => {
    const raw: BoundingBox = {
      ne_lat: 60,
      ne_lng: 80,
      sw_lat: 10,
      sw_lng: 20,
    };
    const clamped = clampBoundingBoxToLimits(raw, {
      maxLatDelta: 0.8,
      maxLngDelta: 0.8,
    });

    expect(clamped.ne_lat - clamped.sw_lat).toBeLessThanOrEqual(0.8);
    expect(clamped.ne_lng - clamped.sw_lng).toBeLessThanOrEqual(0.8);
    expect((clamped.ne_lat + clamped.sw_lat) / 2).toBeCloseTo(35, 6);
    expect((clamped.ne_lng + clamped.sw_lng) / 2).toBeCloseTo(50, 6);
  });
});
