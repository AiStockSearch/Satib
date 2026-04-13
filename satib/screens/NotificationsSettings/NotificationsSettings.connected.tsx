import React, { memo, useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import {
  usePatchNotificationSettingsMutation,
  useNotificationSettingsQuery,
  type NotificationChannelSettingsPatchDto,
} from '@/api/notification';
import { StatusModal } from '@/components/Modal/StatusModal';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppRestyleTheme } from '@/theme';
import { parseApiError } from '@/api/http/httpError';
import { ConsoleLogger } from '@/core/logger';
import { uiLogInfo } from '@/core/logger';
import { useAuth } from '@/navigation/auth/AuthContext';
import { useModalVisible } from '@/wrapper/Modal/action.modal';

import { NotificationsSettingsView } from './NotificationsSettings.screen';
import type {
  NotificationsSettingsRow,
  NotificationsSettingsViewProps,
} from './NotificationsSettings.types';
import {
  NOTIFICATION_SERVER_CHANNEL_EMAIL,
  NOTIFICATION_SERVER_CHANNEL_PUSH,
  NOTIFICATION_SERVER_CHANNEL_SMS,
  NOTIFICATIONS_SETTINGS_INITIAL_ITEMS,
  isNotificationServerChannelId,
} from './NotificationsSettings.constants';
import { notificationsSettingsStorage } from './utils/notificationsSettingsStorage';
import { useNotificationsSettingsToggles } from './hooks/useNotificationsSettingsToggles';

const logger = new ConsoleLogger({
  debugEnabled: Boolean((globalThis as any).__DEV__) && !process.env.JEST_WORKER_ID,
  prefix: '[NotificationsSettings]',
});

export const NotificationsSettingsScreen = memo(function NotificationsSettingsScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { isSignedIn } = useAuth();
  const { visible: errorVisible, show: showErrorModal, hide: hideErrorModal } = useModalVisible();
  const {
    visible: patchErrorVisible,
    show: showPatchErrorModal,
    hide: hidePatchErrorModal,
  } = useModalVisible();

  const toggleFallbackError = i18n._(t`Не удалось изменить настройку уведомлений.`);
  const [toggleErrorMessage, setToggleErrorMessage] = useState(toggleFallbackError);
  const [patchErrorMessage, setPatchErrorMessage] = useState(toggleFallbackError);

  const settingsQuery = useNotificationSettingsQuery({ enabled: isSignedIn });
  const patchMutation = usePatchNotificationSettingsMutation();

  const { items, onToggle: onToggleCategory } = useNotificationsSettingsToggles({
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
    uiLogInfo('ui.action', {
      actionId: 'notifications_settings.back.press',
      screen: 'NotificationsSettings',
      target: 'HeaderBack',
    });
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate(APP_ROUTER.Home as never);
  }, [navigation]);

  const onChannelToggle = useCallback(
    (id: string) => {
      uiLogInfo('ui.action', {
        actionId: 'notifications_settings.channel.toggle',
        screen: 'NotificationsSettings',
        target: 'ServerChannelSwitch',
        channelId: id,
      });
      const d = settingsQuery.data;
      if (!d) return;
      let patch: NotificationChannelSettingsPatchDto;
      if (id === NOTIFICATION_SERVER_CHANNEL_EMAIL) {
        patch = { emailEnabled: !d.emailEnabled };
      } else if (id === NOTIFICATION_SERVER_CHANNEL_SMS) {
        patch = { smsEnabled: !d.smsEnabled };
      } else if (id === NOTIFICATION_SERVER_CHANNEL_PUSH) {
        patch = { pushEnabled: !d.pushEnabled };
      } else {
        return;
      }
      patchMutation.mutate(patch, {
        onError: (error) => {
          const parsed = parseApiError(error, toggleFallbackError);
          setPatchErrorMessage(parsed.message);
          showPatchErrorModal();
        },
      });
    },
    [patchMutation, settingsQuery.data, showPatchErrorModal, toggleFallbackError]
  );

  const onAnyToggle = useCallback(
    (id: string) => {
      if (isNotificationServerChannelId(id)) {
        onChannelToggle(id);
        return;
      }
      uiLogInfo('ui.action', {
        actionId: 'notifications_settings.local.toggle',
        screen: 'NotificationsSettings',
        target: 'LocalCategorySwitch',
        categoryId: id,
      });
      onToggleCategory(id);
    },
    [onChannelToggle, onToggleCategory]
  );

  const rows = useMemo((): NotificationsSettingsRow[] => {
    const out: NotificationsSettingsRow[] = [];
    if (isSignedIn) {
      out.push({
        kind: 'sectionHeader',
        id: 'section-server-channels',
        title: i18n._(t`Каналы доставки`),
      });
      if (settingsQuery.isPending && !settingsQuery.data) {
        out.push({
          kind: 'info',
          id: 'channels-loading',
          message: i18n._(t`Загрузка каналов…`),
        });
      } else if (settingsQuery.isError) {
        out.push({
          kind: 'info',
          id: 'channels-error',
          message: i18n._(t`Не удалось загрузить каналы. Проверьте сеть и попробуйте снова.`),
          actionLabel: i18n._(t`Повторить`),
          onActionPress: () => {
            void settingsQuery.refetch();
          },
        });
      } else if (settingsQuery.data) {
        const d = settingsQuery.data;
        const busy = patchMutation.isPending;
        out.push(
          {
            kind: 'toggle',
            item: {
              id: NOTIFICATION_SERVER_CHANNEL_EMAIL,
              title: i18n._(t`Email`),
              subtitle: i18n._(t`Дублирование важных уведомлений на почту`),
              enabled: d.emailEnabled,
              switchDisabled: busy,
            },
          },
          {
            kind: 'toggle',
            item: {
              id: NOTIFICATION_SERVER_CHANNEL_SMS,
              title: i18n._(t`SMS`),
              subtitle: i18n._(t`Короткие текстовые уведомления на телефон`),
              enabled: d.smsEnabled,
              switchDisabled: busy,
            },
          },
          {
            kind: 'toggle',
            item: {
              id: NOTIFICATION_SERVER_CHANNEL_PUSH,
              title: i18n._(t`Push`),
              subtitle: i18n._(t`Уведомления в приложении`),
              enabled: d.pushEnabled,
              switchDisabled: busy,
            },
          }
        );
      }
    }

    out.push({
      kind: 'sectionHeader',
      id: 'section-local-categories',
      title: i18n._(t`Категории на устройстве`),
    });
    for (const it of items) {
      out.push({ kind: 'toggle', item: it });
    }
    return out;
  }, [
    i18n,
    isSignedIn,
    items,
    patchMutation.isPending,
    settingsQuery.data,
    settingsQuery.isError,
    settingsQuery.isPending,
    settingsQuery.refetch,
  ]);

  const viewProps = useMemo<NotificationsSettingsViewProps>(
    () => ({
      descriptionColor: colors.notificationMeta,
      headerTitle: i18n._(t`Настройки уведомлений`),
      description: i18n._(
        t`Каналы доставки синхронизируются с сервером. Категории ниже хранятся только на этом устройстве.`
      ),
      rows,
      bottomInset: insets.bottom,
      onPressBack,
      onToggle: onAnyToggle,
    }),
    [colors.notificationMeta, i18n, insets.bottom, onAnyToggle, onPressBack, rows]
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
      <StatusModal
        visible={patchErrorVisible}
        title={i18n._(t`Не удалось сохранить канал`)}
        description={patchErrorMessage}
        buttonLabel={i18n._(t`Понятно`)}
        onClose={hidePatchErrorModal}
        testIDPrefix='notifications-settings-patch-error'
      />
    </>
  );
});
