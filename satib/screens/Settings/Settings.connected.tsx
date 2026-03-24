import React, { memo, useCallback, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { ActionModal } from '@/components/Modal/ActionModal';
import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import { useColorScheme } from '@/components/useColorScheme';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useModalVisible } from '@/wrapper/Modal/action.modal';

import { SettingsScreenView } from './Settings.screen';
import type { SettingsBlockModel } from './Settings.types';

export const SettingsScreen = memo(function SettingsScreen() {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const insets = useSafeAreaInsets();

  const navigation = useNavigation();
  const { visible, show, hide } = useModalVisible();

  const screenBg = scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#F2F3F5';
  const cardBg = scheme === 'dark' ? 'rgba(255,255,255,0.06)' : '#FFFFFF';
  const cardBorder = scheme === 'dark' ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)';
  const separatorColor = scheme === 'dark' ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)';

  const headerTitle = i18n._(t`Настройки профиля`);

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
  const onPressDeleteAccount = useCallback(() => {
    show();
  }, [show]);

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
        onPrimaryPress={hide}
        onSecondaryPress={hide}
        testIDPrefix='delete-account-modal'
      />
    </>
  );
});

