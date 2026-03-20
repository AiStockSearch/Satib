import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { Linking, View } from 'react-native';

import type { PolicyViewModel } from '../Policy.types';
import { PolicyContent } from './PolicyContent';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => React.createElement(View),
  };
});

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));

jest.mock('@/components/Organisms/LegalFooter', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    LegalFooter: () => React.createElement(View, { testID: 'legal-footer' }),
  };
});

describe('PolicyContent', () => {
  const vm: PolicyViewModel = {
    title: 'Политика конфиденциальности',
    intro: 'Мы защищаем вашу личную информацию и используем её только для работы сервиса.',
    sections: [
      {
        heading: '1. Какие данные мы собираем',
        bullets: ['имя, телефон, email'],
      },
      {
        heading: '6. Контакты',
        paragraphs: ['По вопросам конфиденциальности:'],
      },
    ],
    contactEmailLabel: '',
    contactEmail: 'uk33@list.ru',
  };

  it('renders title, sections and email link', () => {
    const onPressBack = jest.fn();

    const { getByTestId, getByText } = render(
      <PolicyContent
        vm={vm}
        onPressBack={onPressBack}
        onPressContactCta={() => undefined}
        onPressContactRow={() => undefined}
      />
    );

    expect(getByTestId('policy-title')).toBeTruthy();
    expect(getByText('1. Какие данные мы собираем')).toBeTruthy();
    expect(getByTestId('policy-email-link')).toBeTruthy();
    expect(getByTestId('legal-footer')).toBeTruthy();
  });

  it('renders bullets and paragraphs from sections', () => {
    const onPressBack = jest.fn();

    const { getByText } = render(
      <PolicyContent
        vm={vm}
        onPressBack={onPressBack}
        onPressContactCta={() => undefined}
        onPressContactRow={() => undefined}
      />
    );

    expect(getByText('имя, телефон, email')).toBeTruthy();
    expect(getByText('По вопросам конфиденциальности:')).toBeTruthy();
  });

  it('opens mailto URL when email label is provided', () => {
    const onPressBack = jest.fn();
    const openURLSpy = jest.spyOn(Linking, 'openURL').mockResolvedValue(true as never);

    const vmWithLabel: PolicyViewModel = {
      ...vm,
      contactEmailLabel: 'По вопросам конфиденциальности:',
      contactEmail: 'uk33@list.ru',
    };

    const { getByTestId } = render(
      <PolicyContent
        vm={vmWithLabel}
        onPressBack={onPressBack}
        onPressContactCta={() => undefined}
        onPressContactRow={() => undefined}
      />
    );

    fireEvent.press(getByTestId('policy-email-link'));
    expect(openURLSpy).toHaveBeenCalledWith('mailto:uk33@list.ru');
  });

  it('calls onPressBack when pressing back button', () => {
    const onPressBack = jest.fn();

    const { getByTestId } = render(
      <PolicyContent
        vm={vm}
        onPressBack={onPressBack}
        onPressContactCta={() => undefined}
        onPressContactRow={() => undefined}
      />
    );

    fireEvent.press(getByTestId('policy-back-button'));
    expect(onPressBack).toHaveBeenCalledTimes(1);
  });

  it('opens mailto URL when pressing email', () => {
    const onPressBack = jest.fn();
    const openURLSpy = jest.spyOn(Linking, 'openURL').mockResolvedValue(true as never);

    const { getByTestId } = render(
      <PolicyContent
        vm={vm}
        onPressBack={onPressBack}
        onPressContactCta={() => undefined}
        onPressContactRow={() => undefined}
      />
    );

    fireEvent.press(getByTestId('policy-email-link'));
    expect(openURLSpy).toHaveBeenCalledWith('mailto:uk33@list.ru');
  });
});

