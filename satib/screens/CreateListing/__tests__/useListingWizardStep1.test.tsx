import { act, renderHook, waitFor } from '@testing-library/react-native';
import * as ExpoLocation from 'expo-location';

import type { ListingWizardLocation } from '@/features/listing-wizard';
import { requestUserGeolocation } from '@/utils/requestUserGeolocation';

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

const EMPTY_LOCATION: ListingWizardLocation = {
  addressLabel: '',
  latitude: null,
  longitude: null,
};

describe('useListingWizardStep1', () => {
  beforeEach(() => {
    jest.clearAllMocks();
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

  it('onMapPickCoordinate dispatches coords then label from reverse geocode', async () => {
    const dispatch = jest.fn();
    const { result } = renderHook(() => useListingWizardStep1(EMPTY_LOCATION, dispatch));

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

    expect(mockedReverseGeocodeAsync).toHaveBeenCalled();
    expect(dispatch).toHaveBeenNthCalledWith(2, {
      type: 'DRAFT_SET_LOCATION',
      location: {
        addressLabel: 'Mock 41.5000, 69.2000',
        latitude: 41.5,
        longitude: 69.2,
      },
    });

    await waitFor(() => {
      expect(result.current.searchQuery).toBe('Mock 41.5000, 69.2000');
    });
  });
});
