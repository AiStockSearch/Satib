import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { SavedSearchCard } from './SavedSearchCard';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => <View />,
  };
});

describe('SavedSearchCard', () => {
  it('renders content and calls onRemove with sourceQuery', () => {
    const onRemove = jest.fn();
    const onPress = jest.fn();
    const item = {
      id: 'id-1',
      sourceQuery: 'Аренда Ташкент-0',
      query: 'Аренда Ташкент',
      categoryLabel: 'Категория:',
      categoryPath: 'Недвижимость',
      sortByLabel: 'Сортировка:',
      sortLabel: 'Сначала дешевле',
      resultBadgeText: '12 результатов',
      resultBadgeTone: 'success' as const,
      emailNotifyLabel: 'Email уведомления',
      emailEnabled: true,
    };

    const { getByText, getByTestId } = render(
      <SavedSearchCard item={item} onRemove={onRemove} onPress={onPress} />
    );

    expect(getByText('Аренда Ташкент')).toBeTruthy();
    expect(getByText('12 результатов')).toBeTruthy();

    fireEvent.press(getByTestId('saved-search-open-id-1'));
    expect(onPress).toHaveBeenCalledWith('Аренда Ташкент-0');

    fireEvent.press(getByTestId('saved-search-remove-id-1'));
    expect(onRemove).toHaveBeenCalledWith('Аренда Ташкент-0');
  });
});
