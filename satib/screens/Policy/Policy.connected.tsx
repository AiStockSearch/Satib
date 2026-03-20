/* eslint-disable lingui/no-unlocalized-strings */
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useMemo } from 'react';

import type { AppStackParamList } from '@/navigation/types';

import { PolicyView } from './Policy.screen';
import type { PolicyHandlers, PolicyViewModel } from './Policy.types';

type Props = NativeStackScreenProps<AppStackParamList, 'Policy'>;

export function PolicyScreen({ navigation }: Props) {
  const onPressBack = useCallback<PolicyHandlers['onPressBack']>(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate('Home' as never);
  }, [navigation]);

  const vm = useMemo<PolicyViewModel>(
    () => ({
      title: 'Политика конфиденциальности',
      intro: 'Мы защищаем вашу личную информацию и используем её только для работы сервиса.',
      sections: [
        {
          heading: '1. Какие данные мы собираем',
          bullets: [
            'имя, телефон, email',
            'данные объявления',
            'фото, сообщение',
            'Техническая информация устройства (IP, модель, cookies)',
          ],
        },
        {
          heading: '2. Зачем мы собираем данные',
          bullets: [
            'Регистрация и вход',
            'Публикация и модерация объявлений',
            'Связь между пользователем и продавцом',
            'Улучшение работы приложения',
            'Борьба с мошенничеством',
            'Отправка уведомлений',
          ],
        },
        {
          heading: '3. Передача данных',
          paragraphs: ['Мы передаем данные только:'],
          bullets: [
            'платежным сервисам (если есть оплата)',
            'аналитике',
            'государственным органам — только по законному запросу',
          ],
        },
        {
          heading: '4. Хранение и защита',
          paragraphs: [
            'Мы используем шифрование, безопасные протоколы и ограниченный доступ.',
            'Данные хранятся столько, сколько нужно для работы сервиса и соблюдения закона.',
          ],
        },
        {
          heading: '5. Ваши права',
          paragraphs: ['Ваши права:'],
          bullets: [
            'Получать информацию',
            'изменять данные',
            'удалять аккаунт',
            'отключить уведомления',
            'запросить копию данных',
          ],
        },
        {
          heading: '6. Контакты',
          paragraphs: ['По вопросам конфиденциальности:'],
        },
      ],
      contactEmailLabel: '',
      contactEmail: 'uk33@list.ru',
    }),
    []
  );

  return <PolicyView vm={vm} onPressBack={onPressBack} />;
}

