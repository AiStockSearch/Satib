import React from 'react';

import type { AboutViewModel } from '../../About.types';
import { AboutView } from '../../About.screen';

const baseVm: AboutViewModel = {
  headerTitle: 'Главная',
  about: {
    pill: 'О компании',
    title: 'Ваша надежная платформа',
    description: 'Описание',
    ctaLabel: 'К покупкам',
  },
  values: {
    title: 'Наши ценности',
    subtitle: 'Подзаголовок',
    items: [
      { title: 'Простота', description: 'Описание 1' },
      { title: 'Безопасность', description: 'Описание 2' },
      { title: 'Доверие', description: 'Описание 3' },
    ],
  },
  features: {
    title: 'Все, что нужно',
    items: [
      { title: 'Интерфейс', description: 'Описание A' },
      { title: 'Ассортимент', description: 'Описание B' },
      { title: 'Поддержка', description: 'Описание C' },
    ],
  },
  download: {
    title: 'Скачивайте приложение!',
    subtitle: 'Лучшие предложения',
    appStoreLabel: 'App Store',
    googlePlayLabel: 'Google Play',
  },
  contacts: {
    title: 'Контакты',
    subtitle: 'Свяжитесь с нами',
    ctaLabel: 'Написать нам',
    items: [{ type: 'phone', label: 'Телефон', value: '+998-71-120-55-00' }],
  },
  map: {
    caption: 'Москва • Россия',
  },
  useYandexMap: false,
  footer: {
    legalText: 'Legal',
    telegramLabel: 'Telegram',
    instagramLabel: 'Instagram',
  },
};

const noopHandlers = {
  onPressAboutCta: () => undefined,
  onPressContactCta: () => undefined,
  onPressAppStore: () => undefined,
  onPressGooglePlay: () => undefined,
  onPressContactRow: () => undefined,
};

export default {
  Default: () => <AboutView vm={baseVm} {...noopHandlers} />,
  ManyItems: () => (
    <AboutView
      vm={{
        ...baseVm,
        values: {
          ...baseVm.values,
          items: Array.from({ length: 7 }).map((_, i) => ({ title: `V${i}`, description: `VD${i}` })),
        },
        features: {
          ...baseVm.features,
          items: Array.from({ length: 7 }).map((_, i) => ({ title: `F${i}`, description: `FD${i}` })),
        },
      }}
      {...noopHandlers}
    />
  ),
  SparseData: () => (
    <AboutView
      vm={{
        ...baseVm,
        values: { ...baseVm.values, items: [] },
        features: { ...baseVm.features, items: [] },
        contacts: { ...baseVm.contacts, items: [] },
      }}
      {...noopHandlers}
    />
  ),
};

