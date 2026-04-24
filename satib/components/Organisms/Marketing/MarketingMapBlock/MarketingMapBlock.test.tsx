import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { MarketingMapBlock } from './MarketingMapBlock';

describe('MarketingMapBlock', () => {
  it('renders map with office markers', () => {
    const { getByTestId, getAllByTestId } = render(<MarketingMapBlock testID='marketing-map' />);
    expect(getByTestId('marketing-map-rnm-map')).toBeTruthy();
    expect(getByTestId('marketing-map-marker-0')).toBeTruthy();
    expect(getByTestId('marketing-map-marker-1')).toBeTruthy();
    expect(getAllByTestId('marketing-map-rnm-bubble')).toHaveLength(2);
  });

  it('shows caption after marker press', () => {
    const { getByTestId, getByText } = render(<MarketingMapBlock testID='marketing-map' />);

    fireEvent.press(getByTestId('marketing-map-marker-0'));

    expect(getByTestId('marketing-map-caption')).toBeTruthy();
    expect(getByText('г. Москва, Спартаковская площадь, д. 16/15, стр. 6')).toBeTruthy();
  });
});
