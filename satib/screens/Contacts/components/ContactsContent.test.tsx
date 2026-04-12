import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { ContactsContent } from './ContactsContent';
import type { ContactsViewModel } from '../Contacts.types';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => React.createElement(View),
  };
});

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 12, bottom: 0, left: 0, right: 0 }),
}));

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

jest.mock('@/components/Organisms/LegalFooter/LegalFooter', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { LegalFooter: () => <View testID='contacts-legal-footer' /> };
});

jest.mock('@/components/Organisms/Marketing/MarketingMapBlock/MarketingMapBlock', () => {
  const React = require('react');
  const { View, Text } = require('react-native');
  return {
    MarketingMapBlock: ({ caption }: { caption: string }) => (
      <View testID='contacts-map'>
        <Text>{caption}</Text>
      </View>
    ),
  };
});

const baseVm: ContactsViewModel = {
  contacts: {
    title: 'Контакты',
    subtitle: 'Подзаголовок',
    ctaLabel: 'Написать',
    items: [
      { type: 'phone', label: 'Телефон', value: '+998-1' },
      { type: 'time', label: 'Время', value: '9–18' },
    ],
  },
  mapCaption: 'Карта',
  useYandexMap: false,
};

describe('ContactsContent', () => {
  it('renders title and map caption', () => {
    const { getByText, getByTestId } = render(
      <ContactsContent
        vm={baseVm}
        onPressBack={() => undefined}
        onPressContactCta={() => undefined}
        onPressContactRow={() => undefined}
      />
    );

    expect(getByText('Контакты')).toBeTruthy();
    expect(getByText('Карта')).toBeTruthy();
    expect(getByTestId('contacts-map')).toBeTruthy();
  });

  it('calls onPressBack when back is pressed', () => {
    const onPressBack = jest.fn();

    const { getByTestId } = render(
      <ContactsContent
        vm={baseVm}
        onPressBack={onPressBack}
        onPressContactCta={() => undefined}
        onPressContactRow={() => undefined}
      />
    );

    fireEvent.press(getByTestId('contacts-back'));
    expect(onPressBack).toHaveBeenCalledTimes(1);
  });
});
