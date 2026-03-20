import React from 'react';
import { render } from '@testing-library/react-native';

import { MarketingMapBlock } from './MarketingMapBlock';

describe('MarketingMapBlock', () => {
  it('renders caption', () => {
    const { getByText } = render(<MarketingMapBlock caption="Ташкент • Узбекистан" />);
    expect(getByText('Ташкент • Узбекистан')).toBeTruthy();
  });
});

