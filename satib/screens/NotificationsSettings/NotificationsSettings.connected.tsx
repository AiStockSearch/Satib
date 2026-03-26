import React, { memo, useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { StatusModal } from '@/components/Modal/StatusModal';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppRestyleTheme } from '@/theme';
import type { NotificationToggleItemModel } from '@/screens/Notifications/components/NotificationToggleItem/NotificationToggleItem';
import { parseApiError } from '@/api/http/httpError';
import { useModalVisible } from '@/wrapper/Modal/action.modal';

import { NotificationsSettingsView } from './NotificationsSettings.screen';
import type { NotificationsSettingsViewProps } from './NotificationsSettings.types';

/**
 * Explicit scope (RFC users-service-profile-stack-2026-03-26, M4.6): granular toggles are local mock-only.
 * Do not send PUT /users/me/settings until notification-service / UpdateSettingsDto contract exists.
 */
const NOTIFICATIONS_SETTINGS_SCOPE = 'mock-local-only' as const;
void NOTIFICATIONS_SETTINGS_SCOPE;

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
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { visible: errorVisible, show: showErrorModal, hide: hideErrorModal } = useModalVisible();

  const [items, setItems] = useState<NotificationToggleItemModel[]>(initialItems);
  const toggleFallbackError = i18n._(t`Не удалось изменить настройку уведомлений.`);
  const [toggleErrorMessage, setToggleErrorMessage] = useState(toggleFallbackError);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate(APP_ROUTER.Home as never);
  }, [navigation]);

  const onToggle = useCallback((id: string) => {
    try {
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item)));
    } catch (error) {
      const parsed = parseApiError(error, toggleFallbackError);
      setToggleErrorMessage(parsed.message);
      showErrorModal();
    }
  }, [showErrorModal, toggleFallbackError]);

  const viewProps = useMemo<NotificationsSettingsViewProps>(
    () => ({
      screenBg: colors.settingsScreenCanvas,
      headerTitle: i18n._(t`Настройки уведомлений`),
      description: i18n._(t`Настройте email-уведомления, чтобы получать только то, что важно именно вам!`),
      items,
      bottomInset: insets.bottom,
      onPressBack,
      onToggle,
    }),
    [colors.settingsScreenCanvas, i18n, insets.bottom, items, onPressBack, onToggle]
  );

  return (
    <>
      <NotificationsSettingsView {...viewProps} />
      <StatusModal
        visible={errorVisible}
        title={i18n._(t`Ошибка обновления`)}
        description={toggleErrorMessage}
        buttonLabel={i18n._(t`Понятно`)}
        onClose={hideErrorModal}
        testIDPrefix='notifications-settings-toggle-error'
      />
    </>
  );
});
