import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useMemo } from 'react';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';

import type { AppStackParamList } from '@/navigation/types';
import { useExternalBrowserFlow } from '@/hooks/useExternalBrowserFlow';

import { AboutView } from './About.screen';
import type { AboutViewModel } from './About.types';
import { Linking } from 'react-native';

type Props = NativeStackScreenProps<AppStackParamList, 'About'>;

export function AboutScreen({ navigation }: Props) {
  const { i18n } = useLingui();
  const { openExternalUrls } = useExternalBrowserFlow({
    onReturn: () => undefined,
    onFailure: () => undefined,
  });

  const onPressAboutCta = useCallback(() => {
    navigation.navigate('Details', {
      itemId: 'home-about',
      title: i18n._(t`Из Home`),
    });
  }, [i18n, navigation]);

  const onPressContactCta = useCallback(() => {
    navigation.navigate('Contacts');
  }, [i18n, navigation]);

  const onPressAppStore = useCallback(() => {
    navigation.navigate('Details', {
      itemId: 'home-app-store',
      title: i18n._(t`App Store`),
    });
  }, [i18n, navigation]);

  const onPressGooglePlay = useCallback(() => {
    navigation.navigate('Details', {
      itemId: 'home-google-play',
      title: i18n._(t`Google Play`),
    });
  }, [i18n, navigation]);

  const vm = useMemo<AboutViewModel>(() => {
    return {
      headerTitle: i18n._(t`Главная`),
      about: {
        pill: i18n._(t`О компании`),
        title: i18n._(t`Ваша надежная платформа\nдля размещения и поиска\nобъявлений!`),
        description: i18n._(
          t`Мы стремимся сделать процесс покупки и продажи удобным, безопасным и приятным для каждого пользователя. Satib — это место, где вы можете найти все, что вам нужно, и предложить свои товары и услуги другим`
        ),
        ctaLabel: i18n._(t`К покупкам`),
      },
      values: {
        title: i18n._(t`Наши ценности`),
        subtitle: i18n._(
          t`Мы стремимся создать пространство, где каждый может легко и безопасно найти нужное предложение или предложить свой товар`
        ),
        items: [
          {
            title: i18n._(t`Простота и удобство`),
            description: i18n._(
              t`Мы делаем всё возможное, чтобы процесс размещения и поиска объявлений был простым и интуитивно понятным`
            ),
          },
          {
            title: i18n._(t`Безопасность`),
            description: i18n._(
              t`Мы обеспечиваем высокий уровень защиты личных данных и предлагаем инструменты для безопасных сделок`
            ),
          },
          {
            title: i18n._(t`Доверие и честность`),
            description: i18n._(
              t`Мы ценим честность и прозрачность, и стремимся создать доверительное сообщество`
            ),
          },
        ],
      },
      features: {
        title: i18n._(t`Все, что нужно для удобной и эффективной работы`),
        items: [
          {
            title: i18n._(t`Интуитивный интерфейс`),
            description: i18n._(
              t`Удобный дизайн сайта позволяет быстро находить и размещать объявления`
            ),
          },
          {
            title: i18n._(t`Широкий ассортимент`),
            description: i18n._(
              t`На нашей платформе представлено множество категорий, от автомобилей и недвижимости до бытовой техники и услуг`
            ),
          },
          {
            title: i18n._(t`Профессиональная поддержка`),
            description: i18n._(
              t`Наша команда поддержки всегда готова помочь в случае возникновения вопросов или проблем`
            ),
          },
        ],
      },
      download: {
        title: i18n._(t`Скачивайте приложение!`),
        subtitle: i18n._(t`Находите лучшие предложения и размещайте свои объявления без лишних хлопот`),
        appStoreLabel: i18n._(t`App Store`),
        googlePlayLabel: i18n._(t`Google Play`),
      },
      contacts: {
        title: i18n._(t`Контакты`),
        subtitle: i18n._(t`Если у вас есть вопросы или предложения, пожалуйста, свяжитесь с нами`),
        ctaLabel: i18n._(t`Написать нам`),

        items: [
          { type: 'phone', label: i18n._(t`Мобильный телефон`), value: i18n._(t`+998-71-120-55-00`) },
          { type: 'time', label: i18n._(t`Время работы`), value: i18n._(t`Пн–Пт с 9:30 до 18:00`) },
          { type: 'email', label: i18n._(t`Электронный адрес`), value: i18n._(t`uk33@list.ru`) },
          {
            type: 'address',
            label: i18n._(t`Юридический адрес`),
            value: i18n._(t`105082, г. Ташкент,\nСпартаковская площадь, 16/15 стр. 6`),
          },
        ],
      },
      map: {
        caption: i18n._(t`Ташкент • Узбекистан`),
      },
      footer: {
        legalText: i18n._(
          t`Satib — онлайн-платформа объявлений.\n© Satib, 2026. Все права защищены.\n\nИспользуя сервис Satib, вы принимаете условия Пользовательского соглашения и Политики конфиденциальности. Размещая объявления и оплачивая услуги на платформе Satib, пользователь принимает условия публичной оферты.\n\nSatib использует рекомендательные технологии для улучшения качества сервиса`
        ),
        telegramLabel: i18n._(t`Telegram`),
        instagramLabel: i18n._(t`Instagram`),
      },
    };
  }, [i18n]);

  const onPressContactRow = (label: 'phone' | 'email' | 'address') => {
    switch (label) {
      case 'phone':
        Linking.openURL(`tel:${vm.contacts.items.find((item) => item.type === 'phone')?.value}`);
        break;
      case 'email':
        Linking.openURL(`mailto:${vm.contacts.items.find((item) => item.type === 'email')?.value}`);
        break;
      case 'address':
        const address = vm.contacts.items.find((item) => item.type === 'address')?.value;
        const encodedAddress = address
          ? encodeURIComponent(address.replace(/\s+/g, ' ').trim())
          : undefined;
        if (!encodedAddress) break;
        void openExternalUrls([
          `https://www.google.com/maps/place/${encodedAddress}`,
        ]);
        break;
    }
  }

  return (
    <AboutView
      vm={vm}
      onPressAboutCta={onPressAboutCta}
      onPressContactCta={onPressContactCta}
      onPressAppStore={onPressAppStore}
      onPressGooglePlay={onPressGooglePlay}
      onPressContactRow={onPressContactRow}
    />
  );
}

