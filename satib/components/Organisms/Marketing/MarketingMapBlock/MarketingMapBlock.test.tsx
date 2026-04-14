import React from 'react';
import { Platform } from 'react-native';
import { render } from '@testing-library/react-native';

import { MarketingMapBlock } from './MarketingMapBlock';

describe('MarketingMapBlock', () => {
  const platformDescriptor = Object.getOwnPropertyDescriptor(Platform, 'OS');

  afterEach(() => {
    if (platformDescriptor) {
      Object.defineProperty(Platform, 'OS', platformDescriptor);
    }
  });

  it('renders caption', () => {
    const { getByText } = render(<MarketingMapBlock caption="Москва • Россия" />);
    expect(getByText('Москва • Россия')).toBeTruthy();
  });

  it('renders bubble label from caption before bullet', () => {
    const { getByText } = render(<MarketingMapBlock caption="Москва • Россия" />);
    expect(getByText('Москва')).toBeTruthy();
  });

  it('renders explicit markerLabel in bubble', () => {
    const { getByText } = render(
      <MarketingMapBlock caption="Москва • Россия" markerLabel="от 1 200 000 ₽" />
    );
    expect(getByText('от 1 200 000 ₽')).toBeTruthy();
  });

  it('renders react-native-maps preview on iOS when coordinates are finite', () => {
    Object.defineProperty(Platform, 'OS', { configurable: true, value: 'ios' });

    const { getByTestId, queryByTestId } = render(
      <MarketingMapBlock
        caption="Москва • Россия"
        testID="marketing-map"
        latitude={55.75}
        longitude={37.61}
      />
    );

    expect(getByTestId('marketing-map-rnm-map')).toBeTruthy();
    expect(getByTestId('marketing-map-rnm-bubble')).toBeTruthy();
    expect(queryByTestId('marketing-map-bubble')).toBeNull();
  });

  it('renders react-native-maps preview on Android when coordinates are finite', () => {
    Object.defineProperty(Platform, 'OS', { configurable: true, value: 'android' });

    const { getByTestId, queryByTestId } = render(
      <MarketingMapBlock
        caption="Москва • Россия"
        testID="marketing-map"
        latitude={55.75}
        longitude={37.61}
      />
    );

    expect(getByTestId('marketing-map-rnm-map')).toBeTruthy();
    expect(getByTestId('marketing-map-rnm-bubble')).toBeTruthy();
    expect(queryByTestId('marketing-map-bubble')).toBeNull();
  });

  it('keeps stub when latitude is missing', () => {
    Object.defineProperty(Platform, 'OS', { configurable: true, value: 'ios' });

    const { queryByTestId } = render(
      <MarketingMapBlock caption="Москва • Россия" testID="marketing-map" longitude={37.61} />
    );

    expect(queryByTestId('marketing-map-rnm-map')).toBeNull();
    expect(queryByTestId('marketing-map-bubble')).toBeTruthy();
  });

});
