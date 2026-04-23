import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import type { RealtyMapController } from '@/screens/RealtyMap/RealtyMap.types';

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
    onMapReady: jest.fn(),
    onRegionChangeComplete: jest.fn(),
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

  it('renders address modal when visibility flag is enabled and wires close/select', () => {
    const controller = createController({ mapReady: true, isAddressSearchVisible: true });
    const { getByTestId } = renderRealtyMapScreen(<RealtyMapScreen controller={controller} />);

    fireEvent.press(getByTestId('realty-map-address-result-0'));
    fireEvent.press(getByTestId('realty-map-address-close'));

    expect(controller.onSelectAddress).toHaveBeenCalledTimes(1);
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
