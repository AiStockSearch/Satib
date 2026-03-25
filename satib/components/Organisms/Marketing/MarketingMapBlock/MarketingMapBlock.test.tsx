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
});

