/* eslint-disable lingui/no-unlocalized-strings */
import { fireEvent } from '@testing-library/react-native';
import React from 'react';

import { resolveUseYandexMap } from '@/screens/CategoryFiltersMapPicker/utils/mapPickerEnginePolicy';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { MapsSelectWizardMap } from '../components/MapsSelectWizard/screen';

jest.mock('@/screens/CategoryFiltersMapPicker/utils/mapPickerEnginePolicy', () => ({
  resolveUseYandexMap: jest.fn(() => false),
}));

const mockedResolveUseYandexMap = resolveUseYandexMap as jest.MockedFunction<typeof resolveUseYandexMap>;

function renderMap(extra: Partial<React.ComponentProps<typeof MapsSelectWizardMap>> = {}) {
  const onPickCoordinate = extra.onPickCoordinate ?? jest.fn();
  const onMyLocationPress = extra.onMyLocationPress ?? jest.fn();
  return renderWithRestyle(
    <MapsSelectWizardMap
      markerLatitude={extra.markerLatitude ?? null}
      markerLongitude={extra.markerLongitude ?? null}
      onPickCoordinate={onPickCoordinate}
      onMyLocationPress={onMyLocationPress}
      markerAccessibilityHint={extra.markerAccessibilityHint ?? 'hint'}
      myLocationAccessibilityLabel={extra.myLocationAccessibilityLabel ?? 'Моё место'}
      mapTestID={extra.mapTestID}
      myLocationTestID={extra.myLocationTestID}
    />,
  );
}

describe('MapsSelectWizardMap', () => {
  beforeEach(() => {
    mockedResolveUseYandexMap.mockReturnValue(false);
  });

  it('renders react-native-maps branch when Yandex is off', () => {
    const { getByTestId, queryByTestId } = renderMap();
    expect(getByTestId('listing-wizard-step1-map')).toBeTruthy();
    expect(getByTestId('listing-wizard-step1-map-rnm')).toBeTruthy();
    expect(queryByTestId('listing-wizard-step1-map-yamap')).toBeNull();
  });

  it('renders YaMap branch when policy selects Yandex', () => {
    mockedResolveUseYandexMap.mockReturnValue(true);
    const { getByTestId, queryByTestId } = renderMap();
    expect(getByTestId('listing-wizard-step1-map-yamap')).toBeTruthy();
    expect(queryByTestId('listing-wizard-step1-map-rnm')).toBeNull();
  });

  it('calls onMyLocationPress from chrome button', () => {
    const onMyLocationPress = jest.fn();
    const { getByTestId } = renderMap({ onMyLocationPress });
    fireEvent.press(getByTestId('listing-wizard-step1-my-location'));
    expect(onMyLocationPress).toHaveBeenCalledTimes(1);
  });

  it('calls onPickCoordinate when RNM map fires onPress', () => {
    const onPickCoordinate = jest.fn();
    const { getByTestId } = renderMap({ onPickCoordinate });
    fireEvent(getByTestId('listing-wizard-step1-map-rnm'), 'onPress', {
      nativeEvent: { coordinate: { latitude: 10.5, longitude: 20.25 } },
    });
    expect(onPickCoordinate).toHaveBeenCalledWith(10.5, 20.25);
  });

  it('calls onPickCoordinate when YaMap fires onMapPress', () => {
    mockedResolveUseYandexMap.mockReturnValue(true);
    const onPickCoordinate = jest.fn();
    const { getByTestId } = renderMap({ onPickCoordinate });
    fireEvent(getByTestId('listing-wizard-step1-map-yamap'), 'onMapPress', {
      nativeEvent: { lat: 41.1, lon: 69.2 },
    });
    expect(onPickCoordinate).toHaveBeenCalledWith(41.1, 69.2);
  });

  it('exposes pick marker testID', () => {
    const { getByTestId } = renderMap();
    expect(getByTestId('listing-wizard-step1-pick-marker')).toBeTruthy();
  });

  it('honors custom mapTestID and myLocationTestID', () => {
    const { getByTestId } = renderMap({
      mapTestID: 'custom-map-wrap',
      myLocationTestID: 'custom-my-loc',
    });
    expect(getByTestId('custom-map-wrap')).toBeTruthy();
    expect(getByTestId('custom-map-wrap-rnm')).toBeTruthy();
    expect(getByTestId('custom-my-loc')).toBeTruthy();
  });
});

