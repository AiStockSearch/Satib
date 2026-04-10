import {
  createInitialPinControllerState,
  reducePinControllerState,
} from './pinController.reducer';
import {
  getClusteredVisiblePins,
  getFocusTarget,
  getNearestPins,
  getPinByCoordinate,
} from './pinController.selectors';

const PINS = [
  { id: 'a', latitude: 41.3, longitude: 69.25, priceLabel: '1' },
  { id: 'b', latitude: 41.3001, longitude: 69.2501, priceLabel: '2' },
  { id: 'c', latitude: 41.31, longitude: 69.26, priceLabel: '3' },
  { id: 'd', latitude: 41.32, longitude: 69.27, priceLabel: '4' },
];

describe('pinController', () => {
  it('creates initial state', () => {
    const state = createInitialPinControllerState(PINS);
    expect(state.sourcePins).toHaveLength(4);
    expect(state.clusteredPins.length).toBeGreaterThan(0);
  });

  it('applies viewport and returns visible pins', () => {
    const s0 = createInitialPinControllerState(PINS);
    const s1 = reducePinControllerState(s0, {
      type: 'SET_VIEWPORT',
      bounds: {
        northEast: { latitude: 41.305, longitude: 69.255 },
        southWest: { latitude: 41.299, longitude: 69.249 },
      },
    });
    expect(getClusteredVisiblePins(s1).length).toBeGreaterThanOrEqual(1);
  });

  it('selects and focuses by coordinate search', () => {
    const s0 = createInitialPinControllerState(PINS);
    const s1 = reducePinControllerState(s0, {
      type: 'SEARCH_BY_COORDINATE',
      latitude: 41.31,
      longitude: 69.26,
      toleranceDeg: 0.0002,
    });
    expect(getFocusTarget(s1)?.id).toBe('c');
  });

  it('autofocuses nearest and cycles focus', () => {
    const s0 = createInitialPinControllerState(PINS);
    const s1 = reducePinControllerState(s0, {
      type: 'AUTOFOCUS_NEAREST',
      origin: { latitude: 41.3, longitude: 69.25 },
      limit: 3,
    });
    expect(getNearestPins(s1, 3).length).toBeLessThanOrEqual(3);
    const s2 = reducePinControllerState(s1, { type: 'FOCUS_NEXT' });
    expect(getFocusTarget(s2)).toBeTruthy();
  });

  it('finds pin by coordinate selector with tolerance', () => {
    const s0 = createInitialPinControllerState(PINS);
    const pin = getPinByCoordinate(s0, 41.32, 69.27, 0.0001);
    expect(pin?.id).toBe('d');
  });
});
