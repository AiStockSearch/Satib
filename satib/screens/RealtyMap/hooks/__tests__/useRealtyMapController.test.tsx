import { act, renderHook } from '@testing-library/react-native';

import {
  MAX_BBOX_LAT_DELTA,
  MAX_BBOX_LNG_DELTA,
  REALTY_MAP_VIEWPORT_DEBOUNCE_MS,
  type RealtyMapRegion,
} from '@/screens/RealtyMap/RealtyMap.types';

import { useRealtyMapController } from '../useRealtyMapController';

const MOCK_REGION: RealtyMapRegion = {
  latitude: 41.31,
  longitude: 69.24,
  latitudeDelta: 1.2,
  longitudeDelta: 1.2,
};

function getBboxDelta(bbox: {
  ne_lat: number;
  sw_lat: number;
  ne_lng: number;
  sw_lng: number;
}) {
  return {
    lat: bbox.ne_lat - bbox.sw_lat,
    lng: bbox.ne_lng - bbox.sw_lng,
  };
}

const FLOAT_EPSILON = 1e-9;

describe('useRealtyMapController', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('does not run viewport pipeline before mapReady', () => {
    const { result } = renderHook(() => useRealtyMapController());

    act(() => {
      result.current.onRegionChangeComplete(MOCK_REGION);
      jest.advanceTimersByTime(REALTY_MAP_VIEWPORT_DEBOUNCE_MS);
    });

    expect(result.current.mapReady).toBe(false);
    expect(result.current.bboxInput).toBeNull();
    expect(result.current.debouncedBbox).toBeNull();
    expect(result.current.markerDataset).toEqual([]);
    expect(result.current.selectedListingId).toBeNull();
    expect(result.current.debug.lastFetchBboxKey).toBeNull();
  });

  it('updates selected listing id via active listing contract callback', () => {
    const { result } = renderHook(() => useRealtyMapController());

    act(() => {
      result.current.onActiveListingChange?.('listing-42');
    });

    expect(result.current.selectedListingId).toBe('listing-42');

    act(() => {
      result.current.onActiveListingChange?.(null);
    });

    expect(result.current.selectedListingId).toBeNull();
  });

  it('clears selected listing id when map is pressed', () => {
    const { result } = renderHook(() => useRealtyMapController());

    act(() => {
      result.current.onActiveListingChange?.('listing-42');
    });
    expect(result.current.selectedListingId).toBe('listing-42');

    act(() => {
      result.current.onMapPress?.();
    });
    expect(result.current.selectedListingId).toBeNull();
  });

  it('recenters bbox pipeline on empty-map tap coordinate and clears selection', () => {
    const { result } = renderHook(() => useRealtyMapController());

    act(() => {
      result.current.onMapReady();
    });

    act(() => {
      result.current.onRegionChangeComplete({
        latitude: 41.31,
        longitude: 69.24,
        latitudeDelta: 0.2,
        longitudeDelta: 0.2,
      });
    });

    act(() => {
      result.current.onActiveListingChange?.('listing-42');
    });

    const beforeTapBbox = result.current.bboxInput;
    expect(beforeTapBbox).not.toBeNull();
    expect(result.current.selectedListingId).toBe('listing-42');

    act(() => {
      result.current.onMapPress?.({ latitude: 41.8, longitude: 69.9 });
    });

    const afterTapBbox = result.current.bboxInput;
    expect(result.current.selectedListingId).toBeNull();
    expect(afterTapBbox).not.toBeNull();
    expect(afterTapBbox).not.toEqual(beforeTapBbox);
    expect(afterTapBbox?.ne_lat).toBeCloseTo(41.9, 10);
    expect(afterTapBbox?.sw_lat).toBeCloseTo(41.7, 10);
    expect(afterTapBbox?.ne_lng).toBeCloseTo(70.0, 10);
    expect(afterTapBbox?.sw_lng).toBeCloseTo(69.8, 10);
  });

  it('starts pipeline after mapReady and exposes debounced bbox key', () => {
    const { result } = renderHook(() => useRealtyMapController());

    act(() => {
      result.current.onMapReady();
    });

    act(() => {
      result.current.onRegionChangeComplete(MOCK_REGION);
    });

    expect(result.current.mapReady).toBe(true);
    expect(result.current.bboxInput).not.toBeNull();
    expect(result.current.debug.lastFetchBboxKey).toBeNull();

    act(() => {
      jest.advanceTimersByTime(REALTY_MAP_VIEWPORT_DEBOUNCE_MS);
    });

    expect(result.current.debouncedBbox).not.toBeNull();
    expect(result.current.debug.lastFetchBboxKey).toBeTruthy();
  });

  it('applies 1500ms debounce before publishing bbox key', () => {
    const { result } = renderHook(() => useRealtyMapController());

    act(() => {
      result.current.onMapReady();
    });

    act(() => {
      result.current.onRegionChangeComplete(MOCK_REGION);
    });

    act(() => {
      jest.advanceTimersByTime(REALTY_MAP_VIEWPORT_DEBOUNCE_MS - 1);
    });

    expect(result.current.debug.lastFetchBboxKey).toBeNull();

    act(() => {
      jest.advanceTimersByTime(1);
    });

    expect(result.current.debug.lastFetchBboxKey).toBeTruthy();
  });

  it('maps known region to expected bbox coordinates', () => {
    const knownRegion: RealtyMapRegion = {
      latitude: 41.31,
      longitude: 69.24,
      latitudeDelta: 0.4,
      longitudeDelta: 0.6,
    };
    const { result } = renderHook(() => useRealtyMapController());

    act(() => {
      result.current.onMapReady();
    });

    act(() => {
      result.current.onRegionChangeComplete(knownRegion);
    });

    expect(result.current.bboxInput?.ne_lat).toBeCloseTo(41.51, 10);
    expect(result.current.bboxInput?.ne_lng).toBeCloseTo(69.54, 10);
    expect(result.current.bboxInput?.sw_lat).toBeCloseTo(41.11, 10);
    expect(result.current.bboxInput?.sw_lng).toBeCloseTo(68.94, 10);
  });

  it('clamps debounced bbox deltas to configured max limits', () => {
    const hugeRegion: RealtyMapRegion = {
      latitude: 41.31,
      longitude: 69.24,
      latitudeDelta: 5,
      longitudeDelta: 6,
    };
    const { result } = renderHook(() => useRealtyMapController());

    act(() => {
      result.current.onMapReady();
    });

    act(() => {
      result.current.onRegionChangeComplete(hugeRegion);
    });

    act(() => {
      jest.advanceTimersByTime(REALTY_MAP_VIEWPORT_DEBOUNCE_MS);
    });

    expect(result.current.debouncedBbox).not.toBeNull();
    const debouncedBbox = result.current.debouncedBbox;
    if (!debouncedBbox) {
      throw new Error('Expected debouncedBbox to be available');
    }

    const delta = getBboxDelta(debouncedBbox);
    expect(delta.lat).toBeLessThanOrEqual(MAX_BBOX_LAT_DELTA + FLOAT_EPSILON);
    expect(delta.lng).toBeLessThanOrEqual(MAX_BBOX_LNG_DELTA + FLOAT_EPSILON);
  });

  it('collapses debounce updates to the latest region change', () => {
    const firstRegion: RealtyMapRegion = {
      latitude: 41.0,
      longitude: 69.0,
      latitudeDelta: 0.2,
      longitudeDelta: 0.2,
    };
    const latestRegion: RealtyMapRegion = {
      latitude: 43.5,
      longitude: 71.7,
      latitudeDelta: 0.6,
      longitudeDelta: 0.6,
    };
    const { result } = renderHook(() => useRealtyMapController());

    act(() => {
      result.current.onMapReady();
    });

    act(() => {
      result.current.onRegionChangeComplete(firstRegion);
      jest.advanceTimersByTime(1000);
    });

    act(() => {
      result.current.onRegionChangeComplete(latestRegion);
      jest.advanceTimersByTime(REALTY_MAP_VIEWPORT_DEBOUNCE_MS - 1);
    });

    expect(result.current.debouncedBbox).toBeNull();

    act(() => {
      jest.advanceTimersByTime(1);
      jest.runOnlyPendingTimers();
    });

    expect(result.current.debouncedBbox?.ne_lat).toBeCloseTo(43.8, 10);
    expect(result.current.debouncedBbox?.ne_lng).toBeCloseTo(72, 10);
    expect(result.current.debouncedBbox?.sw_lat).toBeCloseTo(43.2, 10);
    expect(result.current.debouncedBbox?.sw_lng).toBeCloseTo(71.4, 10);
  });
});
