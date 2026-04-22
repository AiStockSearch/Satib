import { act, renderHook, waitFor } from '@testing-library/react-native';
import * as ExpoLocation from 'expo-location';

import type { ListingWizardLocation } from '@/features/listing-wizard';
import { requestUserGeolocation } from '@/utils/requestUserGeolocation';

import * as LocationKit from '@/core/location-kit';

import { useListingWizardStep1 } from '../hooks/useListingWizardStep1';

jest.mock('@/utils/requestUserGeolocation', () => ({
  requestUserGeolocation: jest.fn(),
}));

jest.mock('expo-location', () => ({
  reverseGeocodeAsync: jest.fn(async () => {
    throw new Error('no geocode in unit tests');
  }),
}));

jest.mock('@/core/location-kit', () => {
  const actual = jest.requireActual<typeof import('@/core/location-kit')>('@/core/location-kit');
  return {
    ...actual,
    fetchForwardGeocodeFirst: jest.fn().mockResolvedValue(null),
  };
});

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
    mockedReverseGeocodeAsync.mockReset();
    mockedReverseGeocodeAsync.mockImplementation(async () => {
      throw new Error('no geocode in unit tests');
    });
    (LocationKit.fetchForwardGeocodeFirst as jest.Mock).mockReset();
    (LocationKit.fetchForwardGeocodeFirst as jest.Mock).mockResolvedValue(null);
    LocationKit.clearOsmReverseCacheForTests();
    LocationKit.clearReverseHistoryForTests();
    if (typeof global.fetch !== 'function') {
      (global as unknown as { fetch: typeof fetch }).fetch = jest.fn() as unknown as typeof fetch;
    }
    getFetchMock().mockResolvedValue({
      ok: true,
      json: async () => ({
        display_name: 'Москва, Московский Кремль, Большая Никольская улица',
        address: {
          city: 'Москва',
          state: 'Москва',
        },
      }),
    } as Response);
  });

  afterEach(() => {
    LocationKit.clearReverseHistoryForTests();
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

  it('restores recent suggestions when query is empty after debounce', async () => {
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
      expect(result.current.suggestions.length).toBeGreaterThan(0);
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
        regionName: undefined,
        street: undefined,
        houseNumber: undefined,
        apartment: undefined,
        postalCode: undefined,
        districtName: undefined,
      },
    });
    expect(result.current.suggestions).toEqual([]);
    expect(result.current.searchQuery).toBe(first.formattedLabel);
  });

  it('applyManualAddress dispatches structured fields and composed addressLabel', () => {
    const dispatch = jest.fn();
    const draft: ListingWizardLocation = {
      ...EMPTY_LOCATION,
      latitude: 55.75,
      longitude: 37.61,
      addressLabel: 'Старый',
    };
    const { result } = renderHook(() => useListingWizardStep1(draft, dispatch));

    act(() => {
      result.current.applyManualAddress({
        regionName: 'ЦФО',
        cityName: 'Москва',
        districtName: 'Тверской район',
        postalCode: '103073',
        street: 'Троицкая улица',
        houseNumber: '18',
        apartment: '19',
      });
    });

    expect(dispatch).toHaveBeenCalledWith({
      type: 'DRAFT_SET_LOCATION',
      location: {
        regionName: 'ЦФО',
        cityName: 'Москва',
        districtName: 'Тверской район',
        postalCode: '103073',
        street: 'Троицкая улица',
        houseNumber: '18',
        apartment: '19',
        addressLabel:
          'Троицкая улица, д. 18, кв. 19, Тверской район, Москва, ЦФО, 103073',
      },
    });
    expect(result.current.searchQuery).toBe(
      'Троицкая улица, д. 18, кв. 19, Тверской район, Москва, ЦФО, 103073',
    );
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
        cityName: 'Москва',
        regionName: 'Москва',
        street: undefined,
        houseNumber: undefined,
        apartment: undefined,
        postalCode: undefined,
        districtName: undefined,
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
    const fallbackSearch = 'Адрес или место';
    const { result } = renderHook(() =>
      useListingWizardStep1(EMPTY_LOCATION, dispatch, {
        onReverseGeocodeCoordinateFallback,
        coordinateFallbackSearchQuery: fallbackSearch,
      }),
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
        street: undefined,
        houseNumber: undefined,
        apartment: undefined,
        postalCode: undefined,
        districtName: undefined,
      },
    });

    await waitFor(() => {
      expect(onReverseGeocodeCoordinateFallback).toHaveBeenCalledTimes(1);
    });

    await waitFor(() => {
      expect(result.current.searchQuery).toBe(fallbackSearch);
    });
    expect(result.current.searchQuery).not.toMatch(/41\.500000/);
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
        street: 'Большая Никольская улица',
        houseNumber: 'Московский Кремль',
        apartment: undefined,
        postalCode: '109012',
        districtName: 'Тверской район',
      },
    });
  });

  it('does not copy street text into houseNumber when expo returns duplicated street in name', async () => {
    getFetchMock().mockResolvedValue({
      ok: false,
      json: async () => ({}),
    } as Response);
    mockedReverseGeocodeAsync.mockResolvedValue([
      {
        city: 'Москва',
        district: 'Район Арбат',
        street: 'Староваганьковский переулок',
        name: 'Староваганьковский переулок',
        postalCode: '119019',
        region: 'Москва',
        country: 'Россия',
        isoCountryCode: 'RU',
      } as ExpoLocation.LocationGeocodedAddress,
    ]);

    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

    act(() => {
      result.current.onMapPickCoordinate(55.749933, 37.612387);
    });

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledTimes(2);
    });

    expect(dispatch).toHaveBeenNthCalledWith(2, {
      type: 'DRAFT_SET_LOCATION',
      location: {
        addressLabel: 'Москва, Район Арбат, Староваганьковский переулок, 119019, Москва, Россия',
        latitude: 55.749933,
        longitude: 37.612387,
        cityName: 'Москва',
        regionName: 'Москва',
        street: 'Староваганьковский переулок',
        houseNumber: undefined,
        apartment: undefined,
        postalCode: '119019',
        districtName: 'Район Арбат',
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
        street: undefined,
        houseNumber: undefined,
        apartment: undefined,
        postalCode: undefined,
        districtName: undefined,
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
        street: undefined,
        houseNumber: undefined,
        apartment: undefined,
        postalCode: undefined,
        districtName: undefined,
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

  it('submitManualAddressToMap sets coordinates from forward geocode hit', async () => {
    (LocationKit.fetchForwardGeocodeFirst as jest.Mock).mockResolvedValue({
      latitude: 55.75,
      longitude: 37.62,
      displayName: 'Москва, Тверская улица, 1',
    });
    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

    let ok = false;
    await act(async () => {
      ok = await result.current.submitManualAddressToMap({
        regionName: 'Москва',
        cityName: 'Москва',
        districtName: '',
        postalCode: '',
        street: 'Тверская',
        houseNumber: '1',
        apartment: '',
      });
    });
    expect(ok).toBe(true);
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'DRAFT_SET_LOCATION',
        location: expect.objectContaining({
          latitude: 55.75,
          longitude: 37.62,
          addressLabel: '1, Тверская, Москва',
          street: 'Тверская',
        }),
      }),
    );
  });

  it('submitManualAddressToMap does not call forward geocode when composed label is empty', async () => {
    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

    let ok = true;
    await act(async () => {
      ok = await result.current.submitManualAddressToMap({
        regionName: '   ',
        cityName: '',
        districtName: '',
        postalCode: '',
        street: '',
        houseNumber: '',
        apartment: '',
      });
    });
    expect(ok).toBe(false);
    expect(LocationKit.fetchForwardGeocodeFirst).not.toHaveBeenCalled();
    expect(dispatch).not.toHaveBeenCalled();
  });

  it('submitManualAddressToMap saves text without coords when forward geocode finds nothing', async () => {
    (LocationKit.fetchForwardGeocodeFirst as jest.Mock).mockResolvedValue(null);
    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

    let ok = true;
    await act(async () => {
      ok = await result.current.submitManualAddressToMap({
        regionName: 'Регион',
        cityName: 'Город',
        districtName: '',
        postalCode: '',
        street: 'Улица',
        houseNumber: '',
        apartment: '',
      });
    });
    expect(ok).toBe(false);
    expect(result.current.manualAddressMapSubmitErrorKey).toBe('not_found');
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'DRAFT_SET_LOCATION',
        location: expect.objectContaining({
          regionName: 'Регион',
          cityName: 'Город',
          street: 'Улица',
        }),
      }),
    );
    const loc = (dispatch.mock.calls[0][0] as { location: Record<string, unknown> }).location;
    expect(loc.latitude).toBeUndefined();
    expect(loc.longitude).toBeUndefined();
  });

  it('submitManualAddressToMap fills street and houseNumber from forward hit when fields are empty', async () => {
    (LocationKit.fetchForwardGeocodeFirst as jest.Mock).mockResolvedValue({
      latitude: 54.73,
      longitude: 55.96,
      displayName: 'Россия, Республика Башкортостан, Уфа, улица Ленина, 25',
      street: 'улица Ленина',
      houseNumber: '25',
      cityName: 'Уфа',
      regionName: 'Республика Башкортостан',
    });
    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

    await act(async () => {
      await result.current.submitManualAddressToMap({
        regionName: '',
        cityName: 'Уфа',
        districtName: '',
        postalCode: '',
        street: '',
        houseNumber: '',
        apartment: '',
      });
    });

    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'DRAFT_SET_LOCATION',
        location: expect.objectContaining({
          latitude: 54.73,
          longitude: 55.96,
          street: 'улица Ленина',
          houseNumber: '25',
        }),
      }),
    );
  });

  it('submitManualAddressToMap retries with fallback queries when first query has no hit', async () => {
    (LocationKit.fetchForwardGeocodeFirst as jest.Mock)
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({
        latitude: 55.75,
        longitude: 37.62,
        displayName: 'Москва, Тверская, 1',
      });

    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

    let ok = false;
    await act(async () => {
      ok = await result.current.submitManualAddressToMap({
        regionName: 'Москва',
        cityName: 'Москва',
        districtName: 'Тверской район',
        postalCode: '103073',
        street: 'Тверская',
        houseNumber: '1',
        apartment: '',
      });
    });

    expect(ok).toBe(true);
    expect(LocationKit.fetchForwardGeocodeFirst).toHaveBeenCalledTimes(2);
    expect((LocationKit.fetchForwardGeocodeFirst as jest.Mock).mock.calls[0][0]).toBe(
      'Тверская, 1, Москва, Москва, 103073',
    );
    expect((LocationKit.fetchForwardGeocodeFirst as jest.Mock).mock.calls[1][0]).toBe(
      'Тверская, 1, Москва, Москва',
    );
  });

  it('submitManualAddressToMap excludes non-numeric house fragment from forward query', async () => {
    (LocationKit.fetchForwardGeocodeFirst as jest.Mock).mockResolvedValue(null);

    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

    await act(async () => {
      await result.current.submitManualAddressToMap({
        regionName: 'Москва',
        cityName: 'Москва',
        districtName: 'Тверской район',
        postalCode: '103073',
        street: 'Троицкий мост',
        houseNumber: 'Александровс',
        apartment: '',
      });
    });

    expect(LocationKit.fetchForwardGeocodeFirst).toHaveBeenCalled();
    expect((LocationKit.fetchForwardGeocodeFirst as jest.Mock).mock.calls[0][0]).toBe(
      'Троицкий мост, Москва, Москва, 103073',
    );
  });

  it('submitManualAddressToMap accepts partial house match when building is omitted in hit', async () => {
    (LocationKit.fetchForwardGeocodeFirst as jest.Mock).mockResolvedValue({
      latitude: 55.757,
      longitude: 37.611,
      displayName: 'Россия, Москва, Никитский переулок, дом 7',
      street: 'Никитский переулок',
      houseNumber: '7',
      cityName: 'Москва',
      regionName: 'Москва',
    });
    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

    let ok = false;
    await act(async () => {
      ok = await result.current.submitManualAddressToMap({
        regionName: 'Москва',
        cityName: 'Москва',
        districtName: 'Тверской район',
        postalCode: '125375',
        street: 'Никитский переулок',
        houseNumber: '7 с2',
        apartment: '',
      });
    });

    expect(ok).toBe(true);
    expect(dispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'DRAFT_SET_LOCATION',
        location: expect.objectContaining({
          latitude: 55.757,
          longitude: 37.611,
          street: 'Никитский переулок',
        }),
      }),
    );
  });
});
