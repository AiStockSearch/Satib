import React from 'react';
import { Alert } from 'react-native';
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

jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);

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

  it('opens alerts for legal link taps', () => {
    const { getByText } = render(
      <LinguiProvider>
        <LegalFooter />
      </LinguiProvider>
    );

    fireEvent.press(getByText('Пользовательского соглашения'));
    fireEvent.press(getByText('Политики конфиденциальности.'));
    fireEvent.press(getByText('условия публичной оферты.'));

    expect(mockNavigate).toHaveBeenCalledWith('Policy');
    expect(Alert.alert).toHaveBeenCalledTimes(2);
  });
});
