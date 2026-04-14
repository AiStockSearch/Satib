import { act, renderHook, waitFor } from '@testing-library/react-native';
import * as ExpoLocation from 'expo-location';

import type { ListingWizardLocation } from '@/features/listing-wizard';
import { requestUserGeolocation } from '@/utils/requestUserGeolocation';

import { clearOsmReverseCacheForTests } from '@/core/location-kit';

import { useListingWizardStep1 } from '../hooks/useListingWizardStep1';

jest.mock('@/utils/requestUserGeolocation', () => ({
  requestUserGeolocation: jest.fn(),
}));

jest.mock('expo-location', () => ({
  reverseGeocodeAsync: jest.fn(async () => {
    throw new Error('no geocode in unit tests');
  }),
}));

const mockedRequestUserGeolocation = requestUserGeolocation as jest.MockedFunction<typeof requestUserGeolocation>;
const mockedReverseGeocodeAsync = ExpoLocation.reverseGeocodeAsync as unknown as jest.MockedFunction<typeof ExpoLocation.reverseGeocodeAsync>;

function getFetchMock(): jest.MockedFunction<typeof fetch> {
  return global.fetch as unknown as jest.MockedFunction<typeof fetch>;
}

const EMPTY_LOCATION: ListingWizardLocation = {
  addressLabel: '',
  latitude: null,
  longitude: null,
};

describe('useListingWizardStep1', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    clearOsmReverseCacheForTests();
    if (typeof global.fetch !== 'function') {
      (global as unknown as { fetch: typeof fetch }).fetch = jest.fn() as unknown as typeof fetch;
    }
    getFetchMock().mockResolvedValue({
      ok: true,
      json: async () => ({ display_name: 'Москва, Московский Кремль, Большая Никольская улица' }),
    } as Response);
  });

  it('initializes searchQuery from draft addressLabel', () => {
    const dispatch = jest.fn();
    const draft: ListingWizardLocation = {
      ...EMPTY_LOCATION,
      addressLabel: 'Стартовый адрес',
    };
    const { result } = renderHook(() => useListingWizardStep1(draft, dispatch));
    expect(result.current.searchQuery).toBe('Стартовый адрес');
  });

  it('syncs searchQuery when draft addressLabel changes', () => {
    const dispatch = jest.fn();
    const { result, rerender } = renderHook(
      ({ loc }: { loc: ListingWizardLocation }) => useListingWizardStep1(loc, dispatch),
      { initialProps: { loc: EMPTY_LOCATION } },
    );
    expect(result.current.searchQuery).toBe('');
    rerender({ loc: { ...EMPTY_LOCATION, addressLabel: 'Новый' } });
    expect(result.current.searchQuery).toBe('Новый');
  });

  it('after debounce, matching query loads mock suggestions', async () => {
    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

    act(() => {
      result.current.setSearchQuery('навои');
    });

    await waitFor(
      () => {
        expect(result.current.suggestions.some((s) => s.id === 'mock-1')).toBe(true);
      },
      { timeout: 3000 },
    );
    expect(result.current.searchLoading).toBe(false);
  });

  it('clears suggestions when query is empty after debounce', async () => {
    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

    act(() => {
      result.current.setSearchQuery('навои');
    });
    await waitFor(() => {
      expect(result.current.suggestions.length).toBeGreaterThan(0);
    });

    act(() => {
      result.current.setSearchQuery('   ');
    });

    await waitFor(() => {
      expect(result.current.suggestions).toEqual([]);
      expect(result.current.searchLoading).toBe(false);
    });
  });

  it('onSelectSuggestion dispatches DRAFT_SET_LOCATION and clears suggestions', async () => {
    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

    act(() => {
      result.current.setSearchQuery('навои');
    });
    await waitFor(() => {
      expect(result.current.suggestions.length).toBeGreaterThan(0);
    });

    const first = result.current.suggestions[0];
    act(() => {
      result.current.onSelectSuggestion(first);
    });

    expect(dispatch).toHaveBeenCalledWith({
      type: 'DRAFT_SET_LOCATION',
      location: {
        addressLabel: first.formattedLabel,
        latitude: first.position.latitude,
        longitude: first.position.longitude,
        cityName: 'Ташкент',
      },
    });
    expect(result.current.suggestions).toEqual([]);
    expect(result.current.searchQuery).toBe(first.formattedLabel);
  });

  it('calls onGeolocationFailed when requestUserGeolocation returns not ok', async () => {
    mockedRequestUserGeolocation.mockResolvedValue({ ok: false, reason: 'permission_denied' });
    const dispatch = jest.fn();
    const onGeolocationFailed = jest.fn();
    const { result } = renderHook(() =>
      useListingWizardStep1(EMPTY_LOCATION, dispatch, { onGeolocationFailed }),
    );

    await act(async () => {
      await result.current.onMyLocationPress();
    });

    expect(onGeolocationFailed).toHaveBeenCalledTimes(1);
    expect(dispatch).not.toHaveBeenCalled();
  });

  it('onMyLocationPress dispatches location when geolocation succeeds', async () => {
    mockedRequestUserGeolocation.mockResolvedValue({
      ok: true,
      latitude: 41.2,
      longitude: 69.1,
    });
    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

    await act(async () => {
      await result.current.onMyLocationPress();
    });

    expect(mockedRequestUserGeolocation).toHaveBeenCalled();
    expect(dispatch).toHaveBeenCalled();
    const calls = dispatch.mock.calls.map((c) => c[0]);
    expect(calls.some((a) => a.type === 'DRAFT_SET_LOCATION')).toBe(true);
  });

  it('onMapPickCoordinate dispatches coords then label from OSM reverse geocode', async () => {
    const dispatch = jest.fn();
    const onReverseGeocodeCoordinateFallback = jest.fn();
    const { result } = renderHook(() =>
      useListingWizardStep1(EMPTY_LOCATION, dispatch, { onReverseGeocodeCoordinateFallback }),
    );

    act(() => {
      result.current.onMapPickCoordinate(41.5, 69.2);
    });

    expect(dispatch).toHaveBeenNthCalledWith(1, {
      type: 'DRAFT_SET_LOCATION',
      location: { latitude: 41.5, longitude: 69.2 },
    });

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledTimes(2);
    });

    expect(getFetchMock()).toHaveBeenCalled();
    expect(dispatch).toHaveBeenNthCalledWith(2, {
      type: 'DRAFT_SET_LOCATION',
      location: {
        addressLabel: 'Москва, Московский Кремль, Большая Никольская улица',
        latitude: 41.5,
        longitude: 69.2,
      },
    });

    await waitFor(() => {
      expect(result.current.searchQuery).toBe('Москва, Московский Кремль, Большая Никольская улица');
    });

    expect(onReverseGeocodeCoordinateFallback).not.toHaveBeenCalled();
  });

  it('falls back to coordinate label when OSM reverse geocode fails', async () => {
    getFetchMock().mockResolvedValue({
      ok: false,
      json: async () => ({}),
    } as Response);
    const dispatch = jest.fn();
    const onReverseGeocodeCoordinateFallback = jest.fn();
    const { result } = renderHook(() =>
      useListingWizardStep1(EMPTY_LOCATION, dispatch, { onReverseGeocodeCoordinateFallback }),
    );

    act(() => {
      result.current.onMapPickCoordinate(41.5, 69.2);
    });

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledTimes(2);
    });

    expect(dispatch).toHaveBeenNthCalledWith(2, {
      type: 'DRAFT_SET_LOCATION',
      location: {
        addressLabel: 'Точка: 41.500000, 69.200000',
        latitude: 41.5,
        longitude: 69.2,
      },
    });

    await waitFor(() => {
      expect(onReverseGeocodeCoordinateFallback).toHaveBeenCalledTimes(1);
    });
  });

  it('falls back to expo reverse geocode when OSM does not return address', async () => {
    getFetchMock().mockResolvedValue({
      ok: false,
      json: async () => ({}),
    } as Response);
    mockedReverseGeocodeAsync.mockResolvedValue([
      {
        city: 'Москва',
        district: 'Тверской район',
        street: 'Большая Никольская улица',
        name: 'Московский Кремль',
        postalCode: '109012',
        region: 'Москва',
        country: 'Россия',
      } as ExpoLocation.LocationGeocodedAddress,
    ]);

    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

    act(() => {
      result.current.onMapPickCoordinate(55.7558, 37.6176);
    });

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledTimes(2);
    });

    expect(dispatch).toHaveBeenNthCalledWith(2, {
      type: 'DRAFT_SET_LOCATION',
      location: {
        addressLabel: 'Москва, Тверской район, Большая Никольская улица, Московский Кремль, 109012, Москва, Россия',
        latitude: 55.7558,
        longitude: 37.6176,
        cityName: 'Москва',
        regionName: 'Москва',
      },
    });
  });

  it('uses OSM cache for repeated coordinates and preserves city/region', async () => {
    getFetchMock().mockResolvedValue({
      ok: true,
      json: async () => ({
        display_name: 'Москва, Московский Кремль',
        address: { city: 'Москва', state: 'Москва' },
      }),
    } as Response);

    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

    act(() => {
      result.current.onMapPickCoordinate(55.7558, 37.6176);
    });

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledTimes(2);
    });

    expect(dispatch).toHaveBeenNthCalledWith(2, {
      type: 'DRAFT_SET_LOCATION',
      location: expect.objectContaining({
        latitude: 55.7558,
        longitude: 37.6176,
        cityName: 'Москва',
        regionName: 'Москва',
      }),
    });

    act(() => {
      result.current.onMapPickCoordinate(55.7558, 37.6176);
    });

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledTimes(4);
    });

    expect(getFetchMock()).toHaveBeenCalledTimes(1);
    expect(dispatch).toHaveBeenNthCalledWith(4, {
      type: 'DRAFT_SET_LOCATION',
      location: expect.objectContaining({
        latitude: 55.7558,
        longitude: 37.6176,
        cityName: 'Москва',
        regionName: 'Москва',
      }),
    });
  });

  it('sets cityName and regionName from OSM reverse geocode address fields', async () => {
    getFetchMock().mockResolvedValue({
      ok: true,
      json: async () => ({
        display_name: 'Арт-платформа, Москва, Россия',
        address: {
          city: 'Москва',
          state: 'Москва',
        },
      }),
    } as Response);

    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

    act(() => {
      result.current.onMapPickCoordinate(55.7593, 37.6152);
    });

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledTimes(2);
    });

    expect(dispatch).toHaveBeenNthCalledWith(2, {
      type: 'DRAFT_SET_LOCATION',
      location: {
        addressLabel: 'Арт-платформа, Москва, Россия',
        latitude: 55.7593,
        longitude: 37.6152,
        cityName: 'Москва',
        regionName: 'Москва',
      },
    });
  });

  it('ignores stale reverse geocode response when user picks another coordinate', async () => {
    let resolveFirst: ((value: Response) => void) | null = null;
    let resolveSecond: ((value: Response) => void) | null = null;

    getFetchMock()
      .mockImplementationOnce(
        () =>
          new Promise<Response>((resolve) => {
            resolveFirst = resolve;
          }),
      )
      .mockImplementationOnce(
        () =>
          new Promise<Response>((resolve) => {
            resolveSecond = resolve;
          }),
      );

    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

    act(() => {
      result.current.onMapPickCoordinate(41.5, 69.2);
      result.current.onMapPickCoordinate(41.6, 69.3);
    });

    expect(dispatch).toHaveBeenNthCalledWith(1, {
      type: 'DRAFT_SET_LOCATION',
      location: { latitude: 41.5, longitude: 69.2 },
    });
    expect(dispatch).toHaveBeenNthCalledWith(2, {
      type: 'DRAFT_SET_LOCATION',
      location: { latitude: 41.6, longitude: 69.3 },
    });

    await act(async () => {
      resolveSecond?.({
        ok: true,
        json: async () => ({ display_name: 'Свежий адрес' }),
      } as Response);
    });

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledTimes(3);
    });
    expect(dispatch).toHaveBeenNthCalledWith(3, {
      type: 'DRAFT_SET_LOCATION',
      location: {
        addressLabel: 'Свежий адрес',
        latitude: 41.6,
        longitude: 69.3,
      },
    });

    await act(async () => {
      resolveFirst?.({
        ok: true,
        json: async () => ({ display_name: 'Устаревший адрес' }),
      } as Response);
    });

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledTimes(3);
    });
  });
});
