import { act, renderHook } from '@testing-library/react-native';

import {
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
    expect(result.current.debug.lastFetchBboxKey).toBeNull();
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
});
