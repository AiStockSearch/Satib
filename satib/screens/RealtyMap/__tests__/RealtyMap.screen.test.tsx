import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { RealtyMapController } from '@/screens/RealtyMap/RealtyMap.types';
import type { RealtyMapCanvasProps } from '@/screens/RealtyMap/components/RealtyMapCanvas/RealtyMapCanvas';

import { RealtyMapScreen } from '../RealtyMap.screen';

jest.mock('react-native-maps', () => {
  const React = require('react');
  const { View } = require('react-native');

  const MockMapView = React.forwardRef(({ children, ...props }: any, _ref) => (
    <View {...props}>{children}</View>
  ));

  return {
    __esModule: true,
    default: MockMapView,
  };
});

function createController(overrides?: Partial<RealtyMapController>): RealtyMapController {
  return {
    mapReady: false,
    bboxInput: null,
    debouncedBbox: null,
    markerDataset: [],
    selectedListingId: null,
    onMapReady: jest.fn(),
    onRegionChangeComplete: jest.fn(),
    onActiveListingChange: jest.fn(),
    onMyLocationPress: jest.fn(),
    onZoomInPress: jest.fn(),
    onZoomOutPress: jest.fn(),
    onOpenAddressSearch: jest.fn(),
    onCloseAddressSearch: jest.fn(),
    onSelectAddress: jest.fn(),
    isAddressSearchVisible: false,
    selectedAddress: null,
    debug: {
      lastFetchBboxKey: null,
    },
    ...overrides,
  };
}

function renderRealtyMapScreen(ui: React.ReactElement) {
  return render(<LinguiProvider>{ui}</LinguiProvider>);
}

describe('RealtyMap.screen', () => {
  let consoleErrorSpy: jest.SpyInstance | null = null;

  afterEach(() => {
    consoleErrorSpy?.mockRestore();
    consoleErrorSpy = null;
  });

  it('renders loading placeholder while map is not ready', () => {
    const { getByTestId } = renderRealtyMapScreen(<RealtyMapScreen controller={createController({ mapReady: false })} />);

    expect(getByTestId('realty-map-loading')).toBeTruthy();
  });

  it('renders controls and wires callbacks from controller', () => {
    const controller = createController({ mapReady: true });
    const { getByTestId } = renderRealtyMapScreen(<RealtyMapScreen controller={controller} />);

    fireEvent.press(getByTestId('realty-map-control-my-location'));
    fireEvent.press(getByTestId('realty-map-control-zoom-in'));
    fireEvent.press(getByTestId('realty-map-control-zoom-out'));
    fireEvent.press(getByTestId('realty-map-control-address-search'));

    expect(controller.onMyLocationPress).toHaveBeenCalledTimes(1);
    expect(controller.onZoomInPress).toHaveBeenCalledTimes(1);
    expect(controller.onZoomOutPress).toHaveBeenCalledTimes(1);
    expect(controller.onOpenAddressSearch).toHaveBeenCalledTimes(1);
  });

  it('passes marker dataset and active listing contract props to canvas', () => {
    const markerDataset = [
      {
        listingId: 'listing-1',
        latitude: 41.31,
        longitude: 69.24,
        price: null,
        currency: null,
        priceLabel: '120 000',
        categorySlug: 'realty',
        subcategorySlug: 'buy-home',
        isFavorite: false,
        title: 'Listing 1',
      },
    ];
    const controller = createController({
      mapReady: true,
      markerDataset,
      selectedListingId: 'listing-1',
    });
    const CanvasProbe = jest.fn((_props: RealtyMapCanvasProps) => null);

    renderRealtyMapScreen(<RealtyMapScreen controller={controller} CanvasComponent={CanvasProbe} />);

    const firstCallProps = CanvasProbe.mock.calls[0]?.[0] as RealtyMapCanvasProps;
    expect(firstCallProps.markers).toBe(markerDataset);
    expect(firstCallProps.activeListingId).toBe('listing-1');
    expect(firstCallProps.onActiveListingChange).toBe(controller.onActiveListingChange);
  });

  it('renders empty-state address modal when visibility flag is enabled and wires close', () => {
    const controller = createController({ mapReady: true, isAddressSearchVisible: true });
    const { getByTestId } = renderRealtyMapScreen(<RealtyMapScreen controller={controller} />);

    expect(getByTestId('realty-map-address-empty-state')).toBeTruthy();
    fireEvent.press(getByTestId('realty-map-address-close'));

    expect(controller.onCloseAddressSearch).toHaveBeenCalledTimes(1);
  });

  it('renders local crash fallback and supports retry reset', () => {
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    let shouldThrow = false;
    const ThrowingCanvas = () => {
      if (shouldThrow) {
        throw new Error('map crash');
      }

      return null;
    };

    const { getByTestId, queryByTestId, rerender } = renderRealtyMapScreen(
      <RealtyMapScreen controller={createController({ mapReady: true })} CanvasComponent={ThrowingCanvas} />,
    );

    shouldThrow = true;
    rerender(
      <LinguiProvider>
        <RealtyMapScreen controller={createController({ mapReady: true })} CanvasComponent={ThrowingCanvas} />
      </LinguiProvider>,
    );

    expect(getByTestId('realty-map-crash-fallback')).toBeTruthy();
    shouldThrow = false;
    fireEvent.press(getByTestId('realty-map-crash-retry'));
    expect(queryByTestId('realty-map-crash-fallback')).toBeNull();
  });
});
