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
