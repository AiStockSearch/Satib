import React from 'react';
import { render } from '@testing-library/react-native';

import { MarketingMapBlock } from './MarketingMapBlock';

describe('MarketingMapBlock', () => {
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

  it('renders Yandex map branch when useYandexMap and coordinates are finite', () => {
    const { getByTestId, queryByTestId } = render(
      <MarketingMapBlock
        caption="Москва • Россия"
        testID="marketing-map"
        useYandexMap
        latitude={55.75}
        longitude={37.61}
      />
    );

    expect(getByTestId('marketing-map-yamap')).toBeTruthy();
    expect(getByTestId('marketing-map-yamap-bubble')).toBeTruthy();
    expect(queryByTestId('marketing-map-bubble')).toBeNull();
  });

  it('keeps stub when useYandexMap but latitude is missing', () => {
    const { queryByTestId } = render(
      <MarketingMapBlock caption="Москва • Россия" testID="marketing-map" useYandexMap longitude={37.61} />
    );

    expect(queryByTestId('marketing-map-yamap')).toBeNull();
    expect(queryByTestId('marketing-map-bubble')).toBeTruthy();
  });
});

