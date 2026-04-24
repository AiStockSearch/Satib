import React from 'react';
import { View } from 'react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { MapShell } from './MapShell';

describe('MapShell', () => {
  afterEach(() => {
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

  it('uses unified map engine path', () => {
    const { getByTestId } = renderWithRestyle(
      <MapShell latitude={41.3111} longitude={69.2797} onPickCoordinate={jest.fn()} testID='map-shell' />,
    );

    expect(getByTestId('map-shell-engine-unified')).toBeTruthy();
  });

  it('renders map view test id for press handling', () => {
    const { getByTestId } = renderWithRestyle(
      <MapShell latitude={41.3111} longitude={69.2797} onPickCoordinate={jest.fn()} testID='map-shell' />,
    );

    expect(getByTestId('map-shell-map')).toBeTruthy();
  });

  it('logs selected map engine via unified resolver', () => {
    const infoSpy = jest.spyOn(console, 'info').mockImplementation(() => {});
    renderWithRestyle(
      <MapShell latitude={41.3111} longitude={69.2797} onPickCoordinate={jest.fn()} testID='map-shell' />,
    );
    expect(infoSpy).toHaveBeenCalledWith(
      '[ui]',
      expect.objectContaining({
        event: 'create_listing_step1_map_engine_selected',
        engine: 'react-native-yamap-plus',
      }),
    );
  });

  it('forwards map press coordinates', () => {
    const onPickCoordinate = jest.fn();
    const { getByTestId } = renderWithRestyle(
      <MapShell latitude={41.3111} longitude={69.2797} onPickCoordinate={onPickCoordinate} testID='map-shell' />,
    );
    const mapView = getByTestId('map-shell-map');
    mapView.props.onPress({
      nativeEvent: { coordinate: { latitude: 55.75, longitude: 37.61 } },
    });
    expect(onPickCoordinate).toHaveBeenCalledWith(55.75, 37.61);
  });
});
