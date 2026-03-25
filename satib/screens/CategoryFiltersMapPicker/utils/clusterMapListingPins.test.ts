import { MAP_PICKER_MOCK_LISTINGS } from '../data/mapPickerMockListings';
import { clusterMapListingPinsAdaptive, clusterMapListingPinsForRnm } from './clusterMapListingPins';

describe('clusterMapListingPins', () => {
  it('adaptive merges pins that are very close', () => {
    const pins = [
      { id: 'a', latitude: 55.79, longitude: 49.12, priceLabel: '1' },
      { id: 'b', latitude: 55.7901, longitude: 49.1201, priceLabel: '2' },
    ];
    expect(clusterMapListingPinsAdaptive(pins)).toHaveLength(1);
  });

  it('adaptive shrinks Tashkent demo pins versus raw count', () => {
    const pins = MAP_PICKER_MOCK_LISTINGS.filter((x) => x.city === 'Ташкент').map((x) => ({
      id: x.id,
      latitude: x.latitude,
      longitude: x.longitude,
      priceLabel: x.priceLabel,
      currencySymbol: x.currencySymbol,
    }));
    expect(pins.length).toBe(6);
    const clustered = clusterMapListingPinsAdaptive(pins);
    expect(clustered.length).toBeGreaterThan(0);
    expect(clustered.length).toBeLessThanOrEqual(pins.length);
    expect(clustered.length).toBeLessThan(6);
  });

  it('forRnm leaves a single pin unchanged', () => {
    const one = [{ id: 'a', latitude: 55, longitude: 49, priceLabel: '1' }];
    expect(clusterMapListingPinsForRnm(one)).toEqual(one);
  });
});
