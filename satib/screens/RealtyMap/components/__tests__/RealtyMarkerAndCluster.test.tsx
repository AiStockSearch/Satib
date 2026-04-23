/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import type { MapMarker } from '@/api/ads/ads.types';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import { RealtyClusterCardCarousel } from '../RealtyClusterCardCarousel/RealtyClusterCardCarousel';
import { RealtyMapCanvas } from '../RealtyMapCanvas/RealtyMapCanvas';
import { RealtyMarker } from '../RealtyMarker/RealtyMarker';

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

describe('RealtyMarker and cluster carousel', () => {
  it('renders favorite heart for favorite marker', () => {
    const marker = createMarker({ isFavorite: true });
    const { getByTestId } = renderWithLingui(<RealtyMarker marker={marker} />);

    expect(getByTestId('realty-marker-favorite-heart')).toBeTruthy();
  });

  it('supports swipe behavior and emits index change in carousel', () => {
    const onIndexChange = jest.fn();
    const items = [createMarker({ listingId: 'a' }), createMarker({ listingId: 'b', latitude: 41.32 })];

    const { getByTestId } = renderWithLingui(
      <RealtyClusterCardCarousel visible items={items} activeIndex={0} onIndexChange={onIndexChange} />,
    );

    expect(getByTestId('realty-cluster-carousel')).toBeTruthy();
    fireEvent(getByTestId('realty-cluster-carousel-list'), 'momentumScrollEnd', {
      nativeEvent: { contentOffset: { x: 500 } },
    });

    expect(onIndexChange).toHaveBeenCalled();
  });

  it('opens cluster carousel from map canvas on cluster marker press', () => {
    const clusteredMarkers = [
      createMarker({ listingId: '1', latitude: 41.3, longitude: 69.2 }),
      createMarker({ listingId: '2', latitude: 41.3, longitude: 69.2 }),
    ];

    const { getByTestId, queryByTestId } = renderWithLingui(
      <RealtyMapCanvas
        onMapReady={jest.fn()}
        onRegionChangeComplete={jest.fn()}
        markers={clusteredMarkers}
        testID='realty-map-canvas'
      />,
    );

    expect(queryByTestId('realty-cluster-carousel')).toBeNull();
    fireEvent.press(getByTestId('realty-map-cluster-0'));
    expect(getByTestId('realty-cluster-carousel')).toBeTruthy();
  });
});
