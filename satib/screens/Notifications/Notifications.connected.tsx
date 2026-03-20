import React, { memo, useCallback, useMemo, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { useColorScheme } from '@/components/useColorScheme';

import { NotificationsView } from './Notifications.screen';
import type { NotificationsItemModel, NotificationsViewProps } from './Notifications.types';

const initialItems: Array<Omit<NotificationsItemModel, 'enabled'> & { enabled: boolean }> = [
  {
    id: 'saved-searches',
    title: 'Сохраненные поиски',
    subtitle: 'Подборки объявлений по вашим сохраненным поискам',
    enabled: false,
  },
  {
    id: 'paid-services',
    title: 'Платные услуги',
    subtitle: 'Изменения статусов подключенных услуг',
    enabled: false,
  },
  {
    id: 'personal-selections',
    title: 'Персональные подборки',
    subtitle: 'Подборки интересующих объявлений и категорий',
    enabled: false,
  },
  {
    id: 'satib-partners',
    title: 'Акции от Satib и наших партнеров',
    subtitle: 'Скидки и специальные предложения',
    enabled: false,
  },
  {
    id: 'seller-discounts',
    title: 'Скидки от продавцов',
    subtitle: 'Акции и персональные предложения',
    enabled: true,
  },
  {
    id: 'news',
    title: 'Новости',
    subtitle: 'Информация о компании и новых функциях Satib',
    enabled: false,
  },
  {
    id: 'tips',
    title: 'Советы от Satib',
    subtitle: 'Рекомендации по эффективной работе с сайтом',
    enabled: false,
  },
  {
    id: 'messages',
    title: 'Сообщения',
    subtitle: 'Уведомления о новых сообщениях в мессенджере',
    enabled: true,
  },
  {
    id: 'reviews',
    title: 'Отзывы',
    subtitle: 'Новые отзывы о вас; предложения оценить другим пользователем и решения об обновлениях',
    enabled: false,
  },
  {
    id: 'delivery',
    title: 'Доставка Satib',
    subtitle: 'Уведомления о статусах заказа',
    enabled: true,
  },
];

export const NotificationsScreen = memo(function NotificationsScreen() {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const screenBg = scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#F2F3F5';

  const headerTitle = i18n._(t`Настройки уведомлений`);
  const description = i18n._(t`Настройте email-уведомления, чтобы получать только то, что важно именно вам!`);

  const [items, setItems] = useState<NotificationsItemModel[]>(() => initialItems);

  const onToggleItem = useCallback((id: string) => {
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, enabled: !x.enabled } : x)));
  }, []);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate('Home' as never);
  }, [navigation]);

  const viewProps = useMemo<NotificationsViewProps>(
    () => ({
      screenBg,
      headerTitle,
      description,
      items,
      onPressBack,
      onToggleItem,
      bottomInset: insets.bottom,
    }),
    [screenBg, headerTitle, description, items, onPressBack, onToggleItem, insets.bottom]
  );

  return <NotificationsView {...viewProps} />;
});

