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
  reverseGeocodeAsync: jest.fn(async () => [
    {
      city: 'Ташкент',
      district: 'Юнусабад',
      street: 'Amir Temur',
      name: '10',
      postalCode: null,
      region: 'Toshkent',
      country: 'Uzbekistan',
      isoCountryCode: 'UZ',
    },
  ]),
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
        'MarkerCardOpen',
        'MarkerCardOpenEightItems',
        'TopBarSearchStageCityResolved',
        'TopBarSearchStageAddressResolved',
        'TopBarPickByPinReadonly',
        'TopBarMyLocationReadonly',
        'MapModeModalVisible',
        'MarkerCardHidden',
      ])
    );
  });

  it('renders yandex scenario with map canvas', () => {
    const Scenario = fixtures.Yandex as ComponentType;
    const { getByTestId, getByLabelText } = render(<Scenario />);
    expect(getByTestId('category-map-picker-canvas')).toBeTruthy();
    expect(getByLabelText('Перейти в центр города')).toBeTruthy();
  });

  it('renders google fallback scenario with map canvas', () => {
    const Scenario = fixtures.GoogleFallback as ComponentType;
    const { getByTestId, getByLabelText } = render(<Scenario />);
    expect(getByTestId('category-map-picker-canvas')).toBeTruthy();
    expect(getByLabelText('Выбранная точка')).toBeTruthy();
  });

  it('shows map canvas for WithCoordinateForm scenario', () => {
    const Scenario = fixtures.WithCoordinateForm as ComponentType;
    const { getByTestId } = render(<Scenario />);
    expect(getByTestId('category-map-picker-canvas')).toBeTruthy();
  });

  it('renders controls under restyle provider', () => {
    const Scenario = fixtures.GoogleFallback as ComponentType;
    const { getByTestId } = renderWithRestyle(<Scenario />);
    expect(getByTestId('category-map-picker-control-zoom-in')).toBeTruthy();
    expect(getByTestId('category-map-picker-control-zoom-out')).toBeTruthy();
    expect(getByTestId('category-map-picker-top-input')).toBeTruthy();
  });

  it('renders map controls for zoom and center-on-pin', () => {
    const Scenario = fixtures.GoogleFallback as ComponentType;
    const { getByTestId } = render(<Scenario />);
    expect(getByTestId('category-map-picker-control-zoom-in')).toBeTruthy();
    expect(getByTestId('category-map-picker-control-zoom-out')).toBeTruthy();
    expect(getByTestId('category-map-picker-control-center-pin')).toBeTruthy();
    expect(getByTestId('category-map-picker-top-back')).toBeTruthy();
    expect(getByTestId('category-map-picker-top-filter')).toBeTruthy();
  });

  it('pressing center-on-pin does not trigger device geolocation', () => {
    const Scenario = fixtures.GoogleFallback as ComponentType;
    const location = require('expo-location');
    const getCurrentPositionAsync = location.getCurrentPositionAsync as jest.Mock;
    const beforeCalls = getCurrentPositionAsync.mock.calls.length;
    const { getByTestId } = render(<Scenario />);
    fireEvent.press(getByTestId('category-map-picker-control-center-pin'));
    expect(getCurrentPositionAsync.mock.calls.length).toBe(beforeCalls);
  });

  it('renders marker card pager for marker card scenario', () => {
    const Scenario = fixtures.MarkerCardOpen as ComponentType;
    const { getByTestId, getByText, getAllByText } = render(<Scenario />);
    expect(getByTestId('category-map-picker-marker-card')).toBeTruthy();
    expect(getByTestId('category-map-picker-marker-card-pager')).toBeTruthy();
    expect(getByText('2 583 460 UZS')).toBeTruthy();
    expect(getAllByText('Нет фото').length).toBeGreaterThan(0);
  });

  it('renders marker card with 8 recommendation items', () => {
    const Scenario = fixtures.MarkerCardOpenEightItems as ComponentType;
    const { getByTestId, getByText } = render(<Scenario />);
    expect(getByTestId('category-map-picker-marker-card-pager')).toBeTruthy();
    expect(getByText('Объявление #8')).toBeTruthy();
  });

  it('renders city-resolved top bar fixture with stage hint', () => {
    const Scenario = fixtures.TopBarSearchStageCityResolved as ComponentType;
    const { getByTestId, getByDisplayValue, getByA11yHint } = render(<Scenario />);
    expect(getByTestId('category-map-picker-top-input')).toBeTruthy();
    expect(getByDisplayValue('Уфа')).toBeTruthy();
    expect(getByA11yHint('map-search-stage:city-resolved')).toBeTruthy();
  });

  it('renders address-resolved top bar fixture with stage hint', () => {
    const Scenario = fixtures.TopBarSearchStageAddressResolved as ComponentType;
    const { getByTestId, getByDisplayValue, getByA11yHint } = render(<Scenario />);
    expect(getByTestId('category-map-picker-top-input')).toBeTruthy();
    expect(getByDisplayValue('Уфа, проспект Октября 92')).toBeTruthy();
    expect(getByA11yHint('map-search-stage:address-resolved')).toBeTruthy();
  });

  it('renders pick-by-pin readonly top bar fixture', () => {
    const Scenario = fixtures.TopBarPickByPinReadonly as ComponentType;
    const { getByTestId, getByDisplayValue } = render(<Scenario />);
    const input = getByTestId('category-map-picker-top-input');
    expect(input).toBeTruthy();
    expect(getByDisplayValue('Точка: 54.735152, 55.958736')).toBeTruthy();
    expect(input.props.editable).toBe(false);
  });

  it('renders my-location readonly top bar fixture', () => {
    const Scenario = fixtures.TopBarMyLocationReadonly as ComponentType;
    const { getByTestId, getByDisplayValue } = render(<Scenario />);
    const input = getByTestId('category-map-picker-top-input');
    expect(input).toBeTruthy();
    expect(getByDisplayValue('Уфа, Центр')).toBeTruthy();
    expect(input.props.editable).toBe(false);
  });

  it('renders map mode modal scenario', () => {
    const Scenario = fixtures.MapModeModalVisible as ComponentType;
    const { getByText, getByTestId } = render(<Scenario />);
    expect(getByText('Режим поиска')).toBeTruthy();
    expect(getByTestId('category-map-picker-mode-search-by-address')).toBeTruthy();
    expect(getByTestId('category-map-picker-mode-pick-by-pin')).toBeTruthy();
    expect(getByTestId('category-map-picker-mode-my-location')).toBeTruthy();
  });

  it('does not render marker card when stack hidden', () => {
    const Scenario = fixtures.MarkerCardHidden as ComponentType;
    const { queryByTestId } = render(<Scenario />);
    expect(queryByTestId('category-map-picker-marker-card')).toBeNull();
  });
});
