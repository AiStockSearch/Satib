import React, { useMemo } from 'react';
import { act, fireEvent, render, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Pressable, View } from 'react-native';

import { adsApi } from '@/api/ads';
import type { MapMarker } from '@/api/ads/ads.types';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { RealtyMapController } from '@/screens/RealtyMap/RealtyMap.types';
import { REALTY_MAP_VIEWPORT_DEBOUNCE_MS } from '@/screens/RealtyMap/RealtyMap.types';
import type { RealtyMapCanvasProps } from '@/screens/RealtyMap/components/RealtyMapCanvas/RealtyMapCanvas';
import { useMapMarkersQuery } from '@/screens/RealtyMap/data/useMapMarkersQuery';
import { useRealtyMapController } from '@/screens/RealtyMap/hooks/useRealtyMapController';

import { RealtyMapScreen } from '../RealtyMap.screen';

jest.mock('@/api/ads', () => ({
  adsApi: {
    searchMap: jest.fn(),
  },
}));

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

function IntegrationCanvas({
  onMapReady,
  onRegionChangeComplete,
  markers = [],
  activeListingId,
  onActiveListingChange,
}: RealtyMapCanvasProps) {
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
      {markers.length > 0 ? (
        <Pressable
          testID={`realty-marker-${markers[0]?.listingId}`}
          onPress={() => onActiveListingChange?.(markers[0]?.listingId ?? null)}
        />
      ) : null}
      {activeListingId ? <View testID='realty-map-point-card' /> : null}
    </View>
  );
}

function RealtyMapIntegrationFixture() {
  const baseController = useRealtyMapController();
  const markersQuery = useMapMarkersQuery({
    bbox: baseController.debouncedBbox ?? { ne_lat: 0, ne_lng: 0, sw_lat: 0, sw_lng: 0 },
    subcategory: 'buy-home',
    zoomBucket: 12,
    enabled: baseController.mapReady && Boolean(baseController.debouncedBbox),
  });

  const controller: RealtyMapController = useMemo(
    () => ({
      ...baseController,
      markerDataset: markersQuery.data ?? [],
    }),
    [baseController, markersQuery.data],
  );

  return <RealtyMapScreen controller={controller} CanvasComponent={IntegrationCanvas} />;
}

describe('RealtyMap.integration', () => {
  const mockSearchMap = adsApi.searchMap as jest.MockedFunction<typeof adsApi.searchMap>;

  beforeEach(() => {
    jest.clearAllMocks();
    mockSearchMap.mockResolvedValue([BASE_MARKER]);
  });

  it('loads realty map flow: mapReady -> render marker -> open point card on marker press', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const screen = render(
      <QueryClientProvider client={queryClient}>
        <LinguiProvider>
          <RealtyMapIntegrationFixture />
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
        categorySlug: 'realty',
        subcategorySlug: 'buy-home',
      }),
    );

    await waitFor(() => {
      expect(screen.getByTestId('realty-marker-1')).toBeTruthy();
    });

    fireEvent.press(screen.getByTestId('realty-marker-1'));

    expect(screen.getByTestId('realty-map-point-card')).toBeTruthy();
  });
});
