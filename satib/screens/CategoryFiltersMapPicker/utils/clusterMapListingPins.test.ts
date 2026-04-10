import { clusterListingPinsAdaptive, clusterListingPinsByThreshold } from '@/core/maps/fabric';

describe('clusterListingPins', () => {
  it('adaptive merges pins that are very close', () => {
    const pins = [
      { id: 'a', latitude: 55.79, longitude: 49.12, priceLabel: '1' },
      { id: 'b', latitude: 55.7901, longitude: 49.1201, priceLabel: '2' },
    ];
    expect(clusterListingPinsAdaptive(pins)).toHaveLength(1);
  });

  it('adaptive shrinks dense synthetic pins versus raw count', () => {
    const pins = [
      { id: 'p1', latitude: 41.3, longitude: 69.25, priceLabel: '1' },
      { id: 'p2', latitude: 41.3001, longitude: 69.2501, priceLabel: '2' },
      { id: 'p3', latitude: 41.3002, longitude: 69.2502, priceLabel: '3' },
      { id: 'p4', latitude: 41.301, longitude: 69.251, priceLabel: '4' },
      { id: 'p5', latitude: 41.3011, longitude: 69.2511, priceLabel: '5' },
      { id: 'p6', latitude: 41.302, longitude: 69.252, priceLabel: '6' },
    ];
    expect(pins.length).toBe(6);
    const clustered = clusterListingPinsAdaptive(pins);
    expect(clustered.length).toBeGreaterThan(0);
    expect(clustered.length).toBeLessThanOrEqual(pins.length);
    expect(clustered.length).toBeLessThan(6);
  });

  it('forRnm leaves a single pin unchanged', () => {
    const one = [{ id: 'a', latitude: 55, longitude: 49, priceLabel: '1' }];
    expect(clusterListingPinsByThreshold(one)).toEqual(one);
  });
});
