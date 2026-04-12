import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import type { AboutViewModel } from '../../About.types';
import { AboutView } from '../../About.screen';

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  return {
    ...actual,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

jest.mock('@/components/Organisms/LegalFooter', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    LegalFooter: () => <View />,
  };
});

const vm: AboutViewModel = {
  headerTitle: 'Главная',
  about: { pill: 'О компании', title: 'About title', description: 'About desc', ctaLabel: 'К покупкам' },
  values: {
    title: 'Наши ценности',
    subtitle: 'Values subtitle',
    items: Array.from({ length: 7 }).map((_, i) => ({ title: `V${i}`, description: `VD${i}` })),
  },
  features: {
    title: 'Функции',
    items: Array.from({ length: 7 }).map((_, i) => ({ title: `F${i}`, description: `FD${i}` })),
  },
  download: {
    title: 'Скачивайте приложение!',
    subtitle: 'Download subtitle',
    appStoreLabel: 'App Store',
    googlePlayLabel: 'Google Play',
  },
  contacts: {
    title: 'Контакты',
    subtitle: 'Contact subtitle',
    ctaLabel: 'Написать нам',
    items: [{ type: 'phone', label: 'Телефон', value: '+998' }],
  },
  map: { caption: 'Москва • Россия' },
  useYandexMap: false,
  footer: { legalText: 'Legal', telegramLabel: 'Telegram', instagramLabel: 'Instagram' },
};

describe('AboutView integration', () => {
  it('renders all sections and invokes handlers', () => {
    const onPressAboutCta = jest.fn();
    const onPressContactCta = jest.fn();
    const onPressAppStore = jest.fn();
    const onPressGooglePlay = jest.fn();

    const { getByText } = render(
      <AboutView
        vm={vm}
        onPressAboutCta={onPressAboutCta}
        onPressContactCta={onPressContactCta}
        onPressAppStore={onPressAppStore}
        onPressGooglePlay={onPressGooglePlay}
        onPressContactRow={() => undefined}
      />
    );

    expect(getByText('О компании')).toBeTruthy();
    expect(getByText('Наши ценности')).toBeTruthy();
    expect(getByText('Функции')).toBeTruthy();
    expect(getByText('Скачивайте приложение!')).toBeTruthy();
    expect(getByText('Контакты')).toBeTruthy();
    expect(getByText('Москва • Россия')).toBeTruthy();

    fireEvent.press(getByText('К покупкам'));
    fireEvent.press(getByText('App Store'));
    fireEvent.press(getByText('Google Play'));
    fireEvent.press(getByText('Написать нам'));

    expect(onPressAboutCta).toHaveBeenCalledTimes(1);
    expect(onPressAppStore).toHaveBeenCalledTimes(1);
    expect(onPressGooglePlay).toHaveBeenCalledTimes(1);
    expect(onPressContactCta).toHaveBeenCalledTimes(1);
  });

  it('renders with empty list sections without crashing', () => {
    const emptyVm: AboutViewModel = {
      ...vm,
      values: { ...vm.values, items: [] },
      features: { ...vm.features, items: [] },
      contacts: { ...vm.contacts, items: [] },
    };

    const { getByText } = render(
      <AboutView
        vm={emptyVm}
        onPressAboutCta={() => undefined}
        onPressContactCta={() => undefined}
        onPressAppStore={() => undefined}
        onPressGooglePlay={() => undefined}
        onPressContactRow={() => undefined}
      />
    );

    expect(getByText('Наши ценности')).toBeTruthy();
    expect(getByText('Функции')).toBeTruthy();
    expect(getByText('Контакты')).toBeTruthy();
  });
});

