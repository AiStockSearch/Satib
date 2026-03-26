import React, { memo, useCallback, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@shopify/restyle';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { ActionModal } from '@/components/Modal/ActionModal';
import { StatusModal } from '@/components/Modal/StatusModal';
import { useDeleteAccountMutation, useUserMeQuery } from '@/api/users';
import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import { APP_ROUTER } from '@/constants/ROUTER';
import { ConsoleLogger } from '@/core/logger/ConsoleLogger';
import { useAuth } from '@/navigation/auth/AuthContext';
import type { AppRestyleTheme } from '@/theme';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import { parseApiError } from '@/api/http/httpError';

import { SettingsScreenView } from './Settings.screen';
import { useDeleteAccountAction } from './hooks/useDeleteAccountAction';
import type { SettingsBlockModel } from './Settings.types';

export const SettingsScreen = memo(function SettingsScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();

  const navigation = useNavigation();
  const { visible, show, hide } = useModalVisible();
  const { visible: authVisible, show: showAuthModal, hide: hideAuthModal } = useModalVisible();
  const { visible: deleteErrorVisible, show: showDeleteErrorModal, hide: hideDeleteErrorModal } = useModalVisible();
  const { signOut, isSignedIn } = useAuth();
  const meQuery = useUserMeQuery({ enabled: isSignedIn });
  const deleteMu = useDeleteAccountMutation();
  const userId = meQuery.data?.id ?? null;

  const screenBg = colors.settingsScreenCanvas;
  const cardBg = colors.settingsCardSurface;
  const cardBorder = colors.settingsCardBorder;
  const separatorColor = colors.settingsRowSeparator;

  const headerTitle = i18n._(t`Настройки профиля`);
  const authRequiredTitle = i18n._(t`Нужна авторизация`);
  const authRequiredDescription = i18n._(t`Чтобы удалить аккаунт, сначала войдите в приложение.`);
  const authRequiredButton = i18n._(t`Понятно`);
  const deleteErrorTitle = i18n._(t`Не удалось удалить аккаунт`);
  const deleteErrorFallbackDescription = i18n._(t`Произошла ошибка при удалении. Попробуйте снова.`);
  const deleteErrorButton = i18n._(t`Повторить`);
  const [deleteErrorDescription, setDeleteErrorDescription] = React.useState(deleteErrorFallbackDescription);
  const deleteAccountLogger = useMemo(
    () => new ConsoleLogger({ debugEnabled: false, prefix: '[DeleteAccountModal]' }),
    []
  );

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate('Home' as never);
  }, [navigation]);

  const onPressEditContacts = useCallback(() => navigation.navigate('EditContacts' as never), [navigation]);
  const onPressEditEmail = useCallback(() => navigation.navigate('EditEmail' as never), [navigation]);
  const onPressRequisites = useCallback(() => navigation.navigate('RequisitesSettings' as never), [navigation]);
  const onPressNotifications = useCallback(() => navigation.navigate(APP_ROUTER.NotificationsSettings as never), [navigation]);

  const onDeleteError = useCallback(
    (error: unknown) => {
      const parsed = parseApiError(error, deleteErrorFallbackDescription);
      setDeleteErrorDescription(parsed.message);
      showDeleteErrorModal();
    },
    [deleteErrorFallbackDescription, showDeleteErrorModal]
  );

  const { onConfirmDelete } = useDeleteAccountAction({
    userId,
    isPending: deleteMu.isPending,
    deleteAccount: deleteMu.mutateAsync,
    signOut,
    onCloseConfirm: hide,
    onDeleteError,
    logger: deleteAccountLogger,
  });

  const onPressDeleteAccount = useCallback(() => {
    if (!isSignedIn || !userId) {
      showAuthModal();
      return;
    }
    show();
  }, [isSignedIn, show, showAuthModal, userId]);

  const blocks = useMemo<SettingsBlockModel[]>(
    () => {
      const rows: SettingsActionRowModel[] = [
        {
          id: 'edit-contacts',
          label: i18n._(t`Изменить контактные данные`),
          onPress: onPressEditContacts,
        },
        {
          id: 'edit-email',
          label: i18n._(t`Изменить email-адрес`),
          onPress: onPressEditEmail,
        },
        {
          id: 'requisites',
          label: i18n._(t`Реквизиты`),
          onPress: onPressRequisites,
        },
        {
          id: 'notifications',
          label: i18n._(t`Настройки уведомлений`),
          onPress: onPressNotifications,
        },
        {
          id: 'delete-account',
          label: i18n._(t`Удалить учётную запись`),
          onPress: onPressDeleteAccount,
        },
      ];

      return [{ id: 'profile-block', rows, backgroundColor: cardBg }];
    },
    [i18n, cardBg, onPressDeleteAccount, onPressEditContacts, onPressEditEmail, onPressRequisites, onPressNotifications]
  );

  return (
    <>
      <SettingsScreenView
        screenBg={screenBg}
        cardBorder={cardBorder}
        separatorColor={separatorColor}
        bottomInset={insets.bottom}
        blocks={blocks}
        headerTitle={headerTitle}
        onPressBack={onPressBack}
      />
      <ActionModal
        visible={visible}
        title={i18n._(t`Удалить аккаунт?`)}
        description={i18n._(t`После удаления все ваши данные, объявления и сообщения будут безвозвратно удалены`)}
        primaryLabel={i18n._(t`Удалить навсегда`)}
        secondaryLabel={i18n._(t`Отмена`)}
        onPrimaryPress={onConfirmDelete}
        onSecondaryPress={hide}
        testIDPrefix='delete-account-modal'
      />
      <StatusModal
        visible={authVisible}
        title={authRequiredTitle}
        description={authRequiredDescription}
        buttonLabel={authRequiredButton}
        onClose={hideAuthModal}
        testIDPrefix='delete-account-auth-required'
      />
      <StatusModal
        visible={deleteErrorVisible}
        title={deleteErrorTitle}
        description={deleteErrorDescription}
        buttonLabel={deleteErrorButton}
        onClose={hideDeleteErrorModal}
        testIDPrefix='delete-account-error'
      />
    </>
  );
});
