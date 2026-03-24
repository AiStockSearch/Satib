import React, { memo, useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { useColorScheme } from '@/components/useColorScheme';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { NotificationToggleItemModel } from '@/screens/Notifications/components/NotificationToggleItem/NotificationToggleItem';

import { NotificationsSettingsView } from './NotificationsSettings.screen';
import type { NotificationsSettingsViewProps } from './NotificationsSettings.types';

const initialItems: NotificationToggleItemModel[] = [
  { id: 'saved-searches', title: 'Сохраненные поиски', subtitle: 'Подборки объявлений по вашим сохранённым поискам', enabled: false },
  { id: 'paid-services', title: 'Платные услуги', subtitle: 'Изменения статусов подключённых услуг', enabled: false },
  { id: 'personal-selections', title: 'Персональные подборки', subtitle: 'Подборки интересующих объявлений и категорий', enabled: false },
  { id: 'partner-promotions', title: 'Акции от Satib и наших партнёров', subtitle: 'Скидки и специальные предложения', enabled: false },
  { id: 'seller-discounts', title: 'Скидки от продавцов', subtitle: 'Акции и персональные предложения', enabled: true },
  { id: 'news', title: 'Новости', subtitle: 'Информация о компании и новых функциях Satib', enabled: false },
  { id: 'tips', title: 'Советы от Satib', subtitle: 'Рекомендации по эффективной работе с сайтом', enabled: false },
  { id: 'messages', title: 'Сообщения', subtitle: 'Уведомления о новых сообщениях в мессенджере', enabled: true },
  { id: 'reviews', title: 'Отзывы', subtitle: 'Новые отзывы о вас, предложения оценить других пользователей и решения об обжалованиях', enabled: false },
  { id: 'delivery', title: 'Доставка Satib', subtitle: 'Уведомления о статусах заказов', enabled: true },
];

export const NotificationsSettingsScreen = memo(function NotificationsSettingsScreen() {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const [items, setItems] = useState<NotificationToggleItemModel[]>(initialItems);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate(APP_ROUTER.Home as never);
  }, [navigation]);

  const onToggle = useCallback((id: string) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item)));
  }, []);

  const viewProps = useMemo<NotificationsSettingsViewProps>(
    () => ({
      screenBg: scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#F2F3F5',
      headerTitle: i18n._(t`Настройки уведомлений`),
      description: i18n._(t`Настройте email-уведомления, чтобы получать только то, что важно именно вам!`),
      items,
      bottomInset: insets.bottom,
      onPressBack,
      onToggle,
    }),
    [i18n, insets.bottom, items, onPressBack, onToggle, scheme]
  );

  return <NotificationsSettingsView {...viewProps} />;
});

