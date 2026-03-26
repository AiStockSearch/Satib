import React, { memo, useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { StatusModal } from '@/components/Modal/StatusModal';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppRestyleTheme } from '@/theme';
import { parseApiError } from '@/api/http/httpError';
import { ConsoleLogger } from '@/core/logger/ConsoleLogger';
import { useModalVisible } from '@/wrapper/Modal/action.modal';

import { NotificationsSettingsView } from './NotificationsSettings.screen';
import type { NotificationsSettingsViewProps } from './NotificationsSettings.types';
import { NOTIFICATIONS_SETTINGS_INITIAL_ITEMS } from './NotificationsSettings.constants';
import { notificationsSettingsStorage } from './utils/notificationsSettingsStorage';
import { useNotificationsSettingsToggles } from './hooks/useNotificationsSettingsToggles';

/**
 * Explicit scope (RFC users-service-profile-stack-2026-03-26, M4.6): granular toggles are local mock-only.
 * Do not send PUT /users/me/settings until notification-service / UpdateSettingsDto contract exists.
 */
const NOTIFICATIONS_SETTINGS_SCOPE = 'mock-local-only' as const;
void NOTIFICATIONS_SETTINGS_SCOPE;

const logger = new ConsoleLogger({
  debugEnabled: Boolean((globalThis as any).__DEV__) && !process.env.JEST_WORKER_ID,
  prefix: '[NotificationsSettings]',
});

export const NotificationsSettingsScreen = memo(function NotificationsSettingsScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { visible: errorVisible, show: showErrorModal, hide: hideErrorModal } = useModalVisible();

  const toggleFallbackError = i18n._(t`Не удалось изменить настройку уведомлений.`);
  const [toggleErrorMessage, setToggleErrorMessage] = useState(toggleFallbackError);

  const { items, onToggle } = useNotificationsSettingsToggles({
    initialItems: NOTIFICATIONS_SETTINGS_INITIAL_ITEMS,
    storage: notificationsSettingsStorage,
    debounceMs: 300,
    logger,
    onError: (error) => {
      const parsed = parseApiError(error, toggleFallbackError);
      setToggleErrorMessage(parsed.message);
      showErrorModal();
    },
  });

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate(APP_ROUTER.Home as never);
  }, [navigation]);

  const viewProps = useMemo<NotificationsSettingsViewProps>(
    () => ({
      descriptionColor: colors.notificationMeta,
      headerTitle: i18n._(t`Настройки уведомлений`),
      description: i18n._(t`Настройте email-уведомления, чтобы получать только то, что важно именно вам!`),
      items,
      bottomInset: insets.bottom,
      onPressBack,
      onToggle,
    }),
    [colors.notificationMeta, i18n, insets.bottom, items, onPressBack, onToggle]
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
