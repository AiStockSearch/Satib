import React from 'react';
import { Text } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';

import { AppStateSurface } from './AppStateSurface';

describe('AppStateSurface', () => {
  it('renders content mode', () => {
    const { getByTestId } = render(
      <AppStateSurface status='content'>
        <Text testID='content'>ok</Text>
      </AppStateSurface>
    );

    expect(getByTestId('content')).toBeTruthy();
  });

  it('renders loading mode', () => {
    const { getByTestId } = render(
      <AppStateSurface status='loading' title='Загрузка...' subtitle='Подождите' loadingTestID='loading-indicator' />
    );

    expect(getByTestId('loading-indicator')).toBeTruthy();
  });

  it('renders error mode with retry', () => {
    const onPress = jest.fn();
    const { getByTestId } = render(
      <AppStateSurface
        status='error'
        title='Ошибка'
        subtitle='Повторите'
        retryAction={{ label: 'Повторить', onPress, testID: 'retry-btn' }}
      />
    );

    fireEvent.press(getByTestId('retry-btn'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

