import React from 'react';
import { Platform, View } from 'react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { MapShell } from './MapShell';

let lastWebViewProps: { onMessage?: (event: { nativeEvent: { data: string } }) => void } | null = null;

jest.mock('@/utils/isRncWebViewNativeAvailable', () => ({
  isRncWebViewNativeAvailable: jest.fn(() => true),
}));

jest.mock('react-native-webview', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    WebView: React.forwardRef((props: { testID?: string; style?: object; onMessage?: (event: { nativeEvent: { data: string } }) => void }, _ref: unknown) => {
      lastWebViewProps = { onMessage: props.onMessage };
      return <View testID={props.testID ?? 'mock-webview'} style={props.style} />;
    }),
  };
});

describe('MapShell', () => {
  const originalPlatformOS = Platform.OS;

  afterEach(() => {
    lastWebViewProps = null;
    Object.defineProperty(Platform, 'OS', { value: originalPlatformOS });
    jest.restoreAllMocks();
  });

  it('renders slot wrappers in unified shell', () => {
    const { getByTestId } = renderWithRestyle(
      <MapShell
        latitude={41.3111}
        longitude={69.2797}
        onPickCoordinate={jest.fn()}
        topOverlay={<View testID='top-content' />}
        bottomOverlay={<View testID='bottom-content' />}
        leftControls={<View testID='left-content' />}
        rightControls={<View testID='right-content' />}
        testID='map-shell'
      />,
    );

    expect(getByTestId('map-shell-slot-top')).toBeTruthy();
    expect(getByTestId('map-shell-slot-bottom')).toBeTruthy();
    expect(getByTestId('map-shell-slot-left')).toBeTruthy();
    expect(getByTestId('map-shell-slot-right')).toBeTruthy();
  });

  it('uses osm engine on android in auto mode', () => {
    Object.defineProperty(Platform, 'OS', { value: 'android' });
    const { getByTestId, queryByTestId } = renderWithRestyle(
      <MapShell latitude={41.3111} longitude={69.2797} onPickCoordinate={jest.fn()} testID='map-shell' />,
    );

    expect(getByTestId('map-shell-engine-osm')).toBeTruthy();
    expect(queryByTestId('map-shell-engine-rnm')).toBeNull();
  });

  it('uses rnm engine on ios in auto mode', () => {
    Object.defineProperty(Platform, 'OS', { value: 'ios' });
    const { getByTestId } = renderWithRestyle(
      <MapShell latitude={41.3111} longitude={69.2797} onPickCoordinate={jest.fn()} testID='map-shell' />,
    );

    expect(getByTestId('map-shell-engine-rnm')).toBeTruthy();
  });

  it('renders dark osm tiles marker on dark theme', () => {
    Object.defineProperty(Platform, 'OS', { value: 'android' });
    const { getByTestId } = renderWithRestyle(
      <MapShell latitude={41.3111} longitude={69.2797} onPickCoordinate={jest.fn()} testID='map-shell' />,
      { forcedScheme: 'dark' },
    );

    expect(getByTestId('map-shell-osm-webview')).toBeTruthy();
  });

  it('ignores out-of-range coordinates from webview bridge', () => {
    Object.defineProperty(Platform, 'OS', { value: 'android' });
    const onPickCoordinate = jest.fn();

    renderWithRestyle(<MapShell latitude={41.3111} longitude={69.2797} onPickCoordinate={onPickCoordinate} testID='map-shell' />);

    lastWebViewProps?.onMessage?.({
      nativeEvent: { data: JSON.stringify({ type: 'pick', latitude: 123, longitude: 456 }) },
    });

    expect(onPickCoordinate).not.toHaveBeenCalled();
  });
});
