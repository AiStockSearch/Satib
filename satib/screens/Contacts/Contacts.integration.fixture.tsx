import React from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { ContactsContent } from './components/ContactsContent';
import type { ContactsViewModel } from './Contacts.types';

export const contactsIntegrationVm: ContactsViewModel = {
  contacts: {
    title: 'Контакты',
    subtitle: 'Если у вас есть вопросы или предложения,\nпожалуйста, свяжитесь с нами',
    ctaLabel: 'Написать нам',
    items: [
      { type: 'phone', label: 'Мобильный телефон', value: '+998-71-120-55-00' },
      { type: 'time', label: 'Время работы', value: 'Пн–Пт с 9:30 до 18:00' },
      { type: 'email', label: 'Электронный адрес', value: 'uk33@list.ru' },
      {
        type: 'address',
        label: 'Юридический адрес',
        value: '105082, г. Ташкент,\nСпартаковская площадь, 16/15 стр. 6',
      },
    ],
  },
  mapCaption: 'Москва • Россия',
  useYandexMap: false,
};

function WithProviders({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaProvider>
      <LinguiProvider>{children}</LinguiProvider>
    </SafeAreaProvider>
  );
}

export default {
  Default: () => (
    <WithProviders>
      <View style={{ flex: 1 }}>
        <ContactsContent
          vm={contactsIntegrationVm}
          onPressBack={() => undefined}
          onPressContactCta={() => undefined}
          onPressContactRow={() => undefined}
        />
      </View>
    </WithProviders>
  ),
};
