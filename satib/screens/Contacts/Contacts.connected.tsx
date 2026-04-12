import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useMemo } from 'react';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';
import { Linking } from 'react-native';

import { MARKETING_MAP_DEMO_MOSCOW_CENTER } from '@/components/Organisms/Marketing/MarketingMapBlock/marketingMapPreview.constants';
import { useMarketingMapYandexInit } from '@/hooks/useMarketingMapYandexInit';
import type { AppStackParamList } from '@/navigation/types';
import { useExternalBrowserFlow } from '@/hooks/useExternalBrowserFlow';

import { ContactsView } from './Contacts.screen';
import type { ContactsHandlers, ContactsViewModel } from './Contacts.types';

type Props = NativeStackScreenProps<AppStackParamList, 'Contacts'>;

export function ContactsScreen({ navigation }: Props) {
  const { i18n } = useLingui();
  const useYandexMap = useMarketingMapYandexInit();
  const { openExternalUrls } = useExternalBrowserFlow({
    onReturn: () => undefined,
    onFailure: () => undefined,
  });

  const onPressBack = useCallback<ContactsHandlers['onPressBack']>(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate('Home' as never);
  }, [navigation]);

  const vm = useMemo<ContactsViewModel>(() => {
    return {
      contacts: {
        title: i18n._(t`Контакты`),
        subtitle: i18n._(
          t`Если у вас есть вопросы или предложения,\nпожалуйста, свяжитесь с нами`
        ),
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
      mapCaption: i18n._(t`Москва • Россия`),
      useYandexMap,
      mapLatitude: MARKETING_MAP_DEMO_MOSCOW_CENTER.latitude,
      mapLongitude: MARKETING_MAP_DEMO_MOSCOW_CENTER.longitude,
    };
  }, [i18n, i18n.locale, useYandexMap]);

  const onPressContactRow = useCallback<ContactsHandlers['onPressContactRow']>(
    (label) => {
      const items = vm.contacts.items;
      const findByType = <T extends 'phone' | 'email' | 'address'>(type: T) =>
        items.find((x) => x.type === type)?.value;

      const phone = findByType('phone');
      const email = findByType('email');
      const address = findByType('address');

      switch (label) {
        case 'phone':
          if (phone) Linking.openURL(`tel:${phone}`);
          break;
        case 'email':
          if (email) Linking.openURL(`mailto:${email}`);
          break;
        case 'address':
          if (address) {
            const encoded = encodeURIComponent(address.replace(/\s+/g, ' ').trim());
            void openExternalUrls([`https://www.google.com/maps/place/${encoded}`]);
          }
          break;
      }
    },
    [openExternalUrls, vm.contacts.items]
  );

  const onPressContactCta = useCallback<ContactsHandlers['onPressContactCta']>(() => {
    const telegramUrl = process.env.EXPO_PUBLIC_SATIB_TELEGRAM_URL as string | undefined;
    if (!telegramUrl) return;

    void openExternalUrls([telegramUrl]);
  }, [openExternalUrls]);

  return (
    <ContactsView
      vm={vm}
      onPressBack={onPressBack}
      onPressContactCta={onPressContactCta}
      onPressContactRow={onPressContactRow}
    />
  );
}

