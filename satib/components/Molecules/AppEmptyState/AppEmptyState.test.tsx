import React from 'react';
import { Text } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import { AppEmptyState } from './AppEmptyState';

describe('AppEmptyState', () => {
  it('renders title and subtitle', () => {
    const { getByText, getByTestId } = render(
      <AppEmptyState title='Пусто' subtitle='Добавьте элементы' testID='app-empty-test' />
    );

    expect(getByText('Пусто')).toBeTruthy();
    expect(getByText('Добавьте элементы')).toBeTruthy();
    expect(getByTestId('app-empty-test')).toBeTruthy();
  });

  it('renders icon mode', () => {
    const { getByTestId } = render(
      <AppEmptyState mode='empty' title='Пусто' subtitle='Нет данных' icon='magnifyingglass' />
    );

    expect(getByTestId('app-empty-state-empty')).toBeTruthy();
  });

  it('renders illustration when provided', () => {
    const { getByTestId } = render(
      <AppEmptyState
        title='Пусто'
        subtitle='Нет данных'
        illustration={<Text testID='app-empty-illustration'>IMG</Text>}
      />
    );

    expect(getByTestId('app-empty-illustration')).toBeTruthy();
  });

  it('handles action button', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <AppEmptyState
        mode='error'
        title='Ошибка'
        subtitle='Попробуйте позже'
        action={{ label: 'Повторить', onPress, testID: 'app-empty-retry' }}
      />
    );

    fireEvent.press(getByTestId('app-empty-retry'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
