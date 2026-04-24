/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import type { MapMarker } from '@/api/ads/ads.types';
import { RealtyMarker } from '@/components/Molecules/RealtyMarker';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { RealtyMapCanvas } from '../RealtyMapCanvas/RealtyMapCanvas';

jest.mock('react-native-maps', () => {
  const React = require('react');
  const { View } = require('react-native');

  const MockMarker = ({ children }: any) => <View>{children}</View>;
  const MockMapView = React.forwardRef(({ children, ...props }: any, _ref) => <View {...props}>{children}</View>);

  return {
    __esModule: true,
    default: MockMapView,
    Marker: MockMarker,
  };
});

function renderWithLingui(ui: React.ReactElement) {
  return render(<LinguiProvider>{ui}</LinguiProvider>);
}

function createMarker(overrides?: Partial<MapMarker>): MapMarker {
  return {
    listingId: 'listing-1',
    latitude: 41.31,
    longitude: 69.29,
    price: null,
    currency: null,
    priceLabel: '120 000',
    categorySlug: 'realty',
    subcategorySlug: 'buy-home',
    isFavorite: false,
    title: 'Тест',
    ...overrides,
  };
}

describe('RealtyMarker and clusters', () => {
  it('renders marker svg shell', () => {
    const marker = createMarker();
    const { getByTestId } = renderWithLingui(<RealtyMarker marker={marker} />);

    expect(getByTestId(`realty-marker-${marker.listingId}`)).toBeTruthy();
  });

  it('renders favorite heart for favorite marker', () => {
    const marker = createMarker({ isFavorite: true });
    const { getByTestId } = renderWithLingui(<RealtyMarker marker={marker} />);

    expect(getByTestId('realty-marker-favorite-heart')).toBeTruthy();
  });

  it('renders custom cluster marker with count and minimum price', () => {
    const clusteredMarkers = [
      createMarker({ listingId: '1', latitude: 41.3, longitude: 69.2, price: 120000, priceLabel: '120 000' }),
      createMarker({ listingId: '2', latitude: 41.3, longitude: 69.2 }),
    ];

    const { getByText } = renderWithLingui(
      <RealtyMapCanvas
        onMapReady={jest.fn()}
        onRegionChangeComplete={jest.fn()}
        markers={clusteredMarkers}
        testID='realty-map-canvas'
      />,
    );

    expect(getByText('2')).toBeTruthy();
    expect(getByText('120000')).toBeTruthy();
  });

  it('updates active listing id on single marker press', () => {
    const onActiveListingChange = jest.fn();
    const markers = [
      createMarker({ listingId: '1', latitude: 41.3, longitude: 69.2 }),
      createMarker({ listingId: '2', latitude: 41.35, longitude: 69.25 }),
    ];

    const { getByTestId } = renderWithLingui(
      <RealtyMapCanvas
        onMapReady={jest.fn()}
        onRegionChangeComplete={jest.fn()}
        onActiveListingChange={onActiveListingChange}
        markers={markers}
        testID='realty-map-canvas'
      />,
    );

    fireEvent.press(getByTestId('realty-marker-1'));

    expect(onActiveListingChange).toHaveBeenCalledWith('1');
  });
});
