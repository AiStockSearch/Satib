import React from 'react';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';

import { IllustratedEmptyState } from './IllustratedEmptyState';

describe('IllustratedEmptyState', () => {
  it('renders title and subtitle', () => {
    const { getByText, getByTestId } = render(
      <IllustratedEmptyState
        title='Пусто'
        subtitle='Добавьте элементы'
        testID='empty-1'
      />
    );

    expect(getByText('Пусто')).toBeTruthy();
    expect(getByText('Добавьте элементы')).toBeTruthy();
    expect(getByTestId('empty-1')).toBeTruthy();
  });

  it('renders illustration inside backdrop', () => {
    const { getByText } = render(
      <IllustratedEmptyState
        title='T'
        subtitle='S'
        illustration={<Text testID='custom-graphic'>SVG</Text>}
      />
    );

    expect(getByText('SVG')).toBeTruthy();
  });

  it('skips backdrop when illustrationBackdrop=false', () => {
    const { getByText } = render(
      <IllustratedEmptyState
        title='T'
        subtitle='S'
        illustration={<Text testID='raw'>X</Text>}
        illustrationBackdrop={false}
      />
    );

    expect(getByText('X')).toBeTruthy();
  });

  it('renders only text when illustration is not passed', () => {
    const { queryByTestId, getByText } = render(
      <IllustratedEmptyState title='Only title' subtitle='Only subtitle' testID='no-illustration' />
    );

    expect(getByText('Only title')).toBeTruthy();
    expect(getByText('Only subtitle')).toBeTruthy();
    expect(queryByTestId('custom-graphic')).toBeNull();
  });
});
