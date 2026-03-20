import React from 'react';
import { render } from '@testing-library/react-native';

import { HomeSectionHeader } from './HomeSectionHeader';

describe('HomeSectionHeader', () => {
  it('renders title', () => {
    const { getByText, getByTestId } = render(<HomeSectionHeader title='Мой заголовок' />);

    expect(getByTestId('home-section-header')).toBeTruthy();
    expect(getByText('Мой заголовок')).toBeTruthy();
  });
});
