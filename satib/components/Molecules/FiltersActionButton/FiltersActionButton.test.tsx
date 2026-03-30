import React from 'react';
import { fireEvent } from '@testing-library/react-native';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';
import { FiltersActionButton } from './FiltersActionButton';

describe('FiltersActionButton', () => {
  it('renders with default test id and label', () => {
    const { getByTestId, getByText } = renderWithRestyle(
      <FiltersActionButton label='Фильтры' onPress={() => undefined} />
    );

    expect(getByTestId('filters-action-button')).toBeTruthy();
    expect(getByText('Фильтры')).toBeTruthy();
  });

  it('calls onPress and supports custom test id', () => {
    const onPress = jest.fn();
    const { getByTestId } = renderWithRestyle(
      <FiltersActionButton label='Фильтры' onPress={onPress} testID='filters-custom' />
    );

    fireEvent.press(getByTestId('filters-custom'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('shows badge when activeCount > 0', () => {
    const { getByText } = renderWithRestyle(
      <FiltersActionButton label='Фильтры' activeCount={12} onPress={() => undefined} />
    );

    expect(getByText('12', { includeHiddenElements: true })).toBeTruthy();
  });
});

