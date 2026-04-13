import React from 'react';

import { HomeSubcategoryCard } from './HomeSubcategoryCard';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

const base = {
  id: 'x',
  label: 'Очень длинная подпись категории для переноса',
  image: undefined,
  backgroundColor: 'rgb(240,240,240)',
  cardWidth: 160,
  onPress: jest.fn(),
};

it('renders long label without throwing', () => {
  const { getByText } = renderWithRestyle(<HomeSubcategoryCard {...base} />);
  expect(getByText(/Очень длинная/)).toBeTruthy();
});
