/* eslint-disable lingui/no-unlocalized-strings */
import React, { type ComponentType } from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import fixtures from './CategoryFiltersMapPicker.fixture';

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: ({ children }: { children: unknown }) => children,
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));

jest.mock('react-native-yamap', () => {
  const React = require('react');
  const { View } = require('react-native');
  const MockMap = React.forwardRef(({ children, ...props }: { children?: unknown }, _ref: unknown) => (
    <View {...props}>{children}</View>
  ));
  const MockMarker = ({ children, ...props }: { children?: unknown }) => <View {...props}>{children}</View>;
  MockMap.init = jest.fn().mockResolvedValue(undefined);
  return {
    __esModule: true,
    default: MockMap,
    Marker: MockMarker,
    Animation: { SMOOTH: 0, LINEAR: 1 },
  };
});

jest.mock('react-native-maps', () => {
  const React = require('react');
  const { View } = require('react-native');
  const MockMap = React.forwardRef(({ children, ...props }: { children?: unknown }, _ref: unknown) => (
    <View {...props}>{children}</View>
  ));
  const MockMarker = ({ children, ...props }: { children?: unknown }) => <View {...props}>{children}</View>;
  return {
    __esModule: true,
    default: MockMap,
    Marker: MockMarker,
    PROVIDER_GOOGLE: 'google',
  };
});

jest.mock('react-native-webview', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    WebView: React.forwardRef((props: { testID?: string; style?: object }, _ref: unknown) => (
      <View testID={props.testID} style={props.style} />
    )),
  };
});

jest.mock('expo-location', () => ({
  Accuracy: { Balanced: 3 },
  PermissionStatus: { GRANTED: 'granted', DENIED: 'denied' },
  hasServicesEnabledAsync: jest.fn(async () => true),
  requestForegroundPermissionsAsync: jest.fn(async () => ({ status: 'granted' })),
  getCurrentPositionAsync: jest.fn(async () => ({
    coords: { latitude: 41.3, longitude: 69.28, altitude: null, accuracy: 10, altitudeAccuracy: null, heading: null, speed: null },
    timestamp: Date.now(),
  })),
}));

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SymbolView: () => <View /> };
});

describe('CategoryFiltersMapPicker fixtures', () => {
  it('exports expected scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(
      expect.arrayContaining([
        'Yandex',
        'WebView',
        'GoogleFallback',
        'PresetFromFarPoint',
        'WithCoordinateForm',
      ])
    );
  });

  it('renders yandex scenario with map canvas', () => {
    const Scenario = fixtures.Yandex as ComponentType;
    const { getByTestId, getByText } = render(<Scenario />);
    expect(getByTestId('category-map-picker-canvas')).toBeTruthy();
    expect(getByText('Перейти в центр города')).toBeTruthy();
  });

  it('renders google fallback scenario with map canvas', () => {
    const Scenario = fixtures.GoogleFallback as ComponentType;
    const { getByTestId, getByText } = render(<Scenario />);
    expect(getByTestId('category-map-picker-canvas')).toBeTruthy();
    expect(getByText('Перейти в центр города')).toBeTruthy();
  });

  it('applies city center by preset button press', () => {
    const Scenario = fixtures.PresetFromFarPoint as ComponentType;
    const { getByTestId, getByLabelText } = render(<Scenario />);
    expect(getByLabelText('Выбранная точка')).toBeTruthy();
    fireEvent.press(getByTestId('category-map-picker-preset'));
    expect(getByLabelText('Ташкент')).toBeTruthy();
  });

  it('opens explore sheet as modal when pill is pressed', () => {
    const Scenario = fixtures.GoogleFallback as ComponentType;
    const { getByTestId, queryByTestId } = renderWithRestyle(<Scenario />);
    expect(queryByTestId('category-map-picker-explore-modal')).toBeNull();
    fireEvent.press(getByTestId('category-map-picker-explore-open'));
    expect(getByTestId('category-map-picker-explore-modal')).toBeTruthy();
    expect(getByTestId('category-map-picker-explore-search')).toBeTruthy();
  });

  it('shows coordinate inputs when WithCoordinateForm scenario is used', () => {
    const Scenario = fixtures.WithCoordinateForm as ComponentType;
    const { getByTestId } = render(<Scenario />);
    expect(getByTestId('category-map-picker-lat')).toBeTruthy();
    expect(getByTestId('category-map-picker-lng')).toBeTruthy();
    expect(getByTestId('category-map-picker-address')).toBeTruthy();
  });
});
