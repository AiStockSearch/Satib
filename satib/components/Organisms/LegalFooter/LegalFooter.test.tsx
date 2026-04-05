import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { LegalFooter } from './LegalFooter';

const mockNavigate = jest.fn();
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
  }),
}));

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 12, left: 0 }),
  };
});

jest.mock('@/components/ExternalLink', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ComponentPressableSocialIcon: ({ testID }: { testID?: string }) => <View testID={testID} />,
  };
});

describe('LegalFooter', () => {
  it('renders legal text blocks', () => {
    const { getByText } = render(
      <LinguiProvider>
        <LegalFooter />
      </LinguiProvider>
    );
    expect(getByText('Satib — онлайн-платформа объявлений.')).toBeTruthy();
    expect(getByText('© Satib, 2026. Все права защищены.')).toBeTruthy();
  });

  it('navigates to Policy for privacy link', () => {
    const { getByText } = render(
      <LinguiProvider>
        <LegalFooter />
      </LinguiProvider>
    );

    fireEvent.press(getByText('Политики конфиденциальности.'));
    expect(mockNavigate).toHaveBeenCalledWith('Policy', { variant: 'privacy' });
    expect(mockNavigate).toHaveBeenCalledTimes(1);
  });

  it('navigates to Policy with terms and offer variants for the other legal links', () => {
    mockNavigate.mockClear();
    const { getByText } = render(
      <LinguiProvider>
        <LegalFooter />
      </LinguiProvider>
    );

    fireEvent.press(getByText('Пользовательского соглашения'));
    fireEvent.press(getByText('условия публичной оферты.'));
    expect(mockNavigate).toHaveBeenCalledTimes(2);
    expect(mockNavigate).toHaveBeenNthCalledWith(1, 'Policy', { variant: 'terms' });
    expect(mockNavigate).toHaveBeenNthCalledWith(2, 'Policy', { variant: 'offer' });
  });
});
