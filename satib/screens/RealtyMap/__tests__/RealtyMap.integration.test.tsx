import React from 'react';
import { act, fireEvent, render, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Pressable, View } from 'react-native';
import { useRoute } from '@react-navigation/native';

import { adsApi } from '@/api/ads';
import type { MapMarker } from '@/api/ads/ads.types';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import { REALTY_MAP_VIEWPORT_DEBOUNCE_MS } from '@/screens/RealtyMap/RealtyMap.types';
import { requestUserGeolocation } from '@/utils/requestUserGeolocation';

import { RealtyMapConnected } from '../RealtyMap.connected';

jest.mock('@/api/ads', () => ({
  adsApi: {
    searchMap: jest.fn(),
    searchMapPoint: jest.fn(),
    getAdDetails: jest.fn(),
  },
}));

jest.mock('@react-navigation/native', () => ({
  useRoute: jest.fn(),
}));

jest.mock('@/utils/requestUserGeolocation', () => ({
  requestUserGeolocation: jest.fn(),
}));

jest.mock('@/screens/RealtyMap/components/RealtyMapCanvas/RealtyMapCanvas', () => {
  const React = require('react');
  const { Pressable, View } = require('react-native');

  function IntegrationCanvas({
    onMapReady,
    onRegionChangeComplete,
    markers = [],
    onActiveListingChange,
    onMapPress,
  }: any) {
    return (
      <View>
        <Pressable testID='realty-map-on-ready-trigger' onPress={onMapReady} />
        <Pressable
          testID='realty-map-on-region-trigger'
          onPress={() =>
            onRegionChangeComplete({
              latitude: 41.31,
              longitude: 69.24,
              latitudeDelta: 0.16,
              longitudeDelta: 0.16,
            })
          }
        />
        <Pressable
          testID='realty-map-empty-tap-trigger'
          onPress={() =>
            onMapPress?.({
              latitude: 41.42,
              longitude: 69.33,
            })
          }
        />
        {markers.length > 0 ? (
          <Pressable
            testID={`realty-marker-${markers[0]?.listingId}`}
            onPress={() => onActiveListingChange?.(markers[0]?.listingId ?? null)}
          />
        ) : null}
      </View>
    );
  }

  return {
    __esModule: true,
    RealtyMapCanvas: IntegrationCanvas,
  };
});

const BASE_MARKER: MapMarker = {
  listingId: '1',
  latitude: 41.31,
  longitude: 69.24,
  price: null,
  currency: null,
  priceLabel: '120 000',
  categorySlug: 'realty',
  subcategorySlug: 'buy-home',
  isFavorite: false,
  title: 'Listing 1',
};

describe('RealtyMap.integration', () => {
  const mockSearchMap = adsApi.searchMap as jest.MockedFunction<typeof adsApi.searchMap>;
  const mockSearchMapPoint = adsApi.searchMapPoint as jest.MockedFunction<typeof adsApi.searchMapPoint>;
  const mockGetAdDetails = adsApi.getAdDetails as jest.MockedFunction<typeof adsApi.getAdDetails>;
  const mockUseRoute = useRoute as jest.MockedFunction<typeof useRoute>;
  const mockRequestUserGeolocation = requestUserGeolocation as jest.MockedFunction<typeof requestUserGeolocation>;

  beforeEach(() => {
    jest.clearAllMocks();
    mockSearchMap.mockResolvedValue([BASE_MARKER]);
    mockSearchMapPoint.mockResolvedValue({
      listingId: '1',
      latitude: 41.31,
      longitude: 69.24,
      title: 'Listing point',
      price: 120000,
      currency: 'UZS',
      priceLabel: '120 000',
      categorySlug: 'realty',
      subcategorySlug: 'buy-home',
      isFavorite: false,
    });
    mockGetAdDetails.mockResolvedValue({
      id: '1',
      title: 'Listing 1',
      priceText: '120 000',
      statusTags: [],
      locationTitle: 'Ташкент',
      locationSubtitle: 'Чиланзар',
      latitude: 41.31,
      longitude: 69.24,
      description: '',
      characteristics: [],
      seller: {
        id: 'seller-1',
        name: 'Seller',
        ratingText: '',
        reviewsText: '',
        lastSeenText: '',
        replySpeedText: '',
      },
      quickQuestions: [],
      listingMeta: {
        listingNumber: '1',
        publishedAt: '',
        views: 0,
      },
      similarItems: [],
      images: [],
      isFavorite: false,
    });
    mockUseRoute.mockReturnValue({
      key: 'RealtyMap-test',
      name: 'RealtyMap',
      params: { initialSubcategory: 'buy-home' },
    } as any);
    mockRequestUserGeolocation.mockResolvedValue({ ok: false, reason: 'unavailable' });
  });

  it('runs runtime branch via RealtyMapConnected: markers query, point query, tap recenter and clear selection on empty tap', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const screen = render(
      <QueryClientProvider client={queryClient}>
        <LinguiProvider>
          <RealtyMapConnected />
        </LinguiProvider>
      </QueryClientProvider>,
    );

    expect(screen.getByTestId('realty-map-loading')).toBeTruthy();

    act(() => {
      fireEvent.press(screen.getByTestId('realty-map-on-ready-trigger'));
    });

    await waitFor(() => {
      expect(screen.queryByTestId('realty-map-loading')).toBeNull();
    });

    act(() => {
      fireEvent.press(screen.getByTestId('realty-map-on-region-trigger'));
    });

    await act(async () => {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, REALTY_MAP_VIEWPORT_DEBOUNCE_MS + 100);
      });
    });

    await waitFor(() => {
      expect(mockSearchMap).toHaveBeenCalledTimes(1);
    });
    expect(mockSearchMap).toHaveBeenCalledWith(
      expect.objectContaining({
        subcategorySlug: 'buy-home',
      }),
    );

    await waitFor(() => {
      expect(screen.getByTestId('realty-marker-1')).toBeTruthy();
    });

    fireEvent.press(screen.getByTestId('realty-marker-1'));

    await waitFor(() => {
      expect(mockSearchMapPoint).toHaveBeenCalledWith({ lat: 41.31, lng: 69.24 });
    });
    expect(screen.getByTestId('realty-map-point-card')).toBeTruthy();

    fireEvent.press(screen.getByTestId('realty-map-empty-tap-trigger'));
    expect(screen.queryByTestId('realty-map-point-card')).toBeNull();

    await act(async () => {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, REALTY_MAP_VIEWPORT_DEBOUNCE_MS + 100);
      });
    });

    await waitFor(() => {
      expect(mockSearchMap).toHaveBeenCalledTimes(2);
    });
  });
});
