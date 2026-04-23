/* eslint-disable lingui/no-unlocalized-strings */
import { fireEvent } from '@testing-library/react-native';
import React from 'react';
import { Platform } from 'react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { MapsSelectWizardMap } from '../components/MapsSelectWizard/screen';
import { MapsSelectWizard } from '../components/MapsSelectWizard/connected';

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

function renderStep1(extra: Partial<React.ComponentProps<typeof MapsSelectWizard>> = {}) {
  return renderWithRestyle(
    <LinguiProvider>
      <MapsSelectWizard
        searchQuery={extra.searchQuery ?? ''}
        onSearchQueryChange={extra.onSearchQueryChange ?? jest.fn()}
        suggestions={extra.suggestions ?? []}
        searchLoading={extra.searchLoading ?? false}
        onSelectSuggestion={extra.onSelectSuggestion ?? jest.fn()}
        markerLatitude={extra.markerLatitude ?? null}
        markerLongitude={extra.markerLongitude ?? null}
        onMapPickCoordinate={extra.onMapPickCoordinate ?? jest.fn()}
        onMyLocationPress={extra.onMyLocationPress ?? jest.fn()}
        onApplyManualAddress={extra.onApplyManualAddress ?? jest.fn()}
        onSubmitManualAddressToMap={extra.onSubmitManualAddressToMap ?? jest.fn().mockResolvedValue(true)}
        manualAddressSubmitLoading={extra.manualAddressSubmitLoading ?? false}
        manualAddressSubmitError={extra.manualAddressSubmitError ?? null}
        onClearManualAddressMapSubmitError={extra.onClearManualAddressMapSubmitError ?? jest.fn()}
        addressForm={
          extra.addressForm ?? {
            regionName: '',
            cityName: '',
            districtName: '',
            postalCode: '',
            street: '',
            houseNumber: '',
            apartment: '',
          }
        }
        copy={
          extra.copy ?? {
            searchPlaceholder: 'Адрес или место',
            searchAccessibilityLabel: 'Поиск адреса',
            addressModalTitle: 'Адрес',
            addressModalSubtitle: 'Подсказка',
            addressFieldPostal: 'Индекс',
            addressFieldRegion: 'Регион',
            addressFieldCity: 'Город',
            addressFieldDistrict: 'Район',
            addressFieldStreet: 'Улица',
            addressFieldHouse: 'Дом',
            addressFieldHouseRequired: 'Укажите номер дома',
            addressModalSubmitLabel: 'Сохранить',
            addressModalCancelLabel: 'Отмена',
            addressModalCloseLabel: 'Закрыть',
            addressModalGeocodeNotFound: 'Не найдено',
            addressModalGeocodeEmpty: 'Пусто',
            openAddressEditorAccessibilityLabel: 'Открыть',
          }
        }
        markerAccessibilityHint={extra.markerAccessibilityHint ?? 'hint'}
        myLocationAccessibilityLabel={extra.myLocationAccessibilityLabel ?? 'Моё место'}
      />
    </LinguiProvider>,
  );
}

describe('MapsSelectWizardMap', () => {
  const originalPlatformOS = Platform.OS;

  afterEach(() => {
    jest.restoreAllMocks();
    Object.defineProperty(Platform, 'OS', { value: originalPlatformOS });
  });

  it('renders osm branch on android', () => {
    Object.defineProperty(Platform, 'OS', { value: 'android' });
    const { getByTestId, queryByTestId } = renderMap();
    expect(getByTestId('listing-wizard-step1-map')).toBeTruthy();
    expect(getByTestId('listing-wizard-step1-map-engine-osm')).toBeTruthy();
    expect(queryByTestId('listing-wizard-step1-map-engine-rnm')).toBeNull();
  });

  it('renders rnm branch on ios', () => {
    Object.defineProperty(Platform, 'OS', { value: 'ios' });
    const { getByTestId } = renderMap();
    expect(getByTestId('listing-wizard-step1-map-engine-rnm')).toBeTruthy();
  });

  it('keeps search area visible with map shell', () => {
    Object.defineProperty(Platform, 'OS', { value: 'android' });
    const { getByTestId } = renderStep1();
    expect(getByTestId('listing-wizard-step1-search.input')).toBeTruthy();
    expect(getByTestId('listing-wizard-step1-map-shell-slot-top')).toBeTruthy();
  });

  it('logs selected map engine', () => {
    const infoSpy = jest.spyOn(console, 'info').mockImplementation(() => {});
    Object.defineProperty(Platform, 'OS', { value: 'android' });

    renderMap();

    expect(infoSpy).toHaveBeenCalledWith(
      '[ui]',
      expect.objectContaining({
        event: 'create_listing_step1_map_engine_selected',
        platform: 'android',
        engine: 'osm',
      }),
    );
  });

  it('calls onMyLocationPress from chrome button', () => {
    const onMyLocationPress = jest.fn();
    const { getByTestId } = renderMap({ onMyLocationPress });
    fireEvent.press(getByTestId('listing-wizard-step1-my-location'));
    expect(onMyLocationPress).toHaveBeenCalledTimes(1);
  });

  it('calls onPickCoordinate when RNM map fires onPress', () => {
    const onPickCoordinate = jest.fn();
    Object.defineProperty(Platform, 'OS', { value: 'ios' });
    const { getByTestId } = renderMap({ onPickCoordinate });
    fireEvent(getByTestId('listing-wizard-step1-map-rnm'), 'onPress', {
      nativeEvent: { coordinate: { latitude: 10.5, longitude: 20.25 } },
    });
    expect(onPickCoordinate).toHaveBeenCalledWith(10.5, 20.25);
  });

  it('exposes pick marker testID', () => {
    Object.defineProperty(Platform, 'OS', { value: 'ios' });
    const { getByTestId } = renderMap();
    expect(getByTestId('listing-wizard-step1-pick-marker')).toBeTruthy();
  });

  it('honors custom mapTestID and myLocationTestID', () => {
    Object.defineProperty(Platform, 'OS', { value: 'ios' });
    const { getByTestId } = renderMap({
      mapTestID: 'custom-map-wrap',
      myLocationTestID: 'custom-my-loc',
    });
    expect(getByTestId('custom-map-wrap')).toBeTruthy();
    expect(getByTestId('custom-map-wrap-engine-rnm')).toBeTruthy();
    expect(getByTestId('custom-my-loc')).toBeTruthy();
  });
});

