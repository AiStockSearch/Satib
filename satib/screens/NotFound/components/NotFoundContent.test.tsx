import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { NotFoundContent } from './NotFoundContent';

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

jest.mock('@/components/AppHeader', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    NotFoundHeader: () => <View testID='not-found-header' />,
  };
});

jest.mock('./NotFoundIllustration', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    NotFoundIllustration: () => <View testID='not-found-illustration' />,
  };
});

jest.mock('@/components/Organisms/LegalFooter/LegalFooter', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    LegalFooter: () => <View testID='legal-footer' />,
  };
});

describe('NotFoundContent', () => {
  const baseProps = {
    searchPlaceholder: 'Поиск...',
    title: 'Страница не найдена',
    subtitle: 'Описание',
    ctaLabel: 'Вернуться',
    onPressGoHome: jest.fn(),
    onPressMenu: jest.fn(),
    onPressNotifications: jest.fn(),
  };

  it('renders key blocks and handles cta press', () => {
    const { getByTestId, getByText } = render(<NotFoundContent {...baseProps} />);

    expect(getByTestId('not-found-header')).toBeTruthy();
    expect(getByTestId('not-found-illustration')).toBeTruthy();
    expect(getByTestId('legal-footer')).toBeTruthy();

    fireEvent.press(getByTestId('not-found-go-home-button'));
    expect(baseProps.onPressGoHome).toHaveBeenCalledTimes(1);
    expect(getByText('Страница не найдена')).toBeTruthy();
  });

  it('renders error message when provided', () => {
    const { getByText } = render(<NotFoundContent {...baseProps} errorMessage='Ошибка загрузки' />);
    expect(getByText('Ошибка загрузки')).toBeTruthy();
  });
});
