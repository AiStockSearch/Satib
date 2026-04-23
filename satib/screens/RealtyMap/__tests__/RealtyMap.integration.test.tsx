import React, { useMemo, useState } from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { Pressable, View } from 'react-native';

import type { MapMarker } from '@/api/ads/ads.types';
import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { RealtyMapController, RealtyMapRegion } from '@/screens/RealtyMap/RealtyMap.types';
import type { RealtyMapCanvasProps } from '@/screens/RealtyMap/components/RealtyMapCanvas/RealtyMapCanvas';

import { RealtyMapScreen } from '../RealtyMap.screen';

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
  markers = [],
  activeListingId,
  onActiveListingChange,
}: RealtyMapCanvasProps) {
  return (
    <View>
      <Pressable testID='realty-map-on-ready-trigger' onPress={onMapReady} />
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
  const [mapReady, setMapReady] = useState(false);
  const [markerDataset, setMarkerDataset] = useState<MapMarker[]>([]);
  const [selectedListingId, setSelectedListingId] = useState<string | null>(null);

  const controller: RealtyMapController = useMemo(
    () => ({
      mapReady,
      bboxInput: null,
      debouncedBbox: null,
      markerDataset,
      selectedListingId,
      onMapReady: () => {
        setMapReady(true);
        setMarkerDataset([BASE_MARKER]);
      },
      onRegionChangeComplete: (_region: RealtyMapRegion) => undefined,
      onActiveListingChange: (listingId) => setSelectedListingId(listingId),
      onMyLocationPress: () => undefined,
      onZoomInPress: () => undefined,
      onZoomOutPress: () => undefined,
      onOpenAddressSearch: () => undefined,
      onCloseAddressSearch: () => undefined,
      onSelectAddress: () => undefined,
      isAddressSearchVisible: false,
      selectedAddress: null,
      debug: {
        lastFetchBboxKey: null,
      },
    }),
    [mapReady, markerDataset, selectedListingId],
  );

  return <RealtyMapScreen controller={controller} CanvasComponent={IntegrationCanvas} />;
}

describe('RealtyMap.integration', () => {
  it('loads realty map flow: mapReady -> render marker -> open point card on marker press', async () => {
    const screen = render(
      <LinguiProvider>
        <RealtyMapIntegrationFixture />
      </LinguiProvider>,
    );

    expect(screen.getByTestId('realty-map-loading')).toBeTruthy();

    fireEvent.press(screen.getByTestId('realty-map-on-ready-trigger'));

    await waitFor(() => {
      expect(screen.getByTestId('realty-marker-1')).toBeTruthy();
    });

    fireEvent.press(screen.getByTestId('realty-marker-1'));

    expect(screen.getByTestId('realty-map-point-card')).toBeTruthy();
  });
});
