import React, { memo, useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { ActionModal } from '@/components/Modal/ActionModal';
import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import { useColorScheme } from '@/components/useColorScheme';
import { tokenManager } from '@/core/auth/TokenManager';
import { useWallet } from '@/core/react/contexts/WalletContext';
import { useAuth } from '@/navigation/auth/AuthContext';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import {
  PROFILE_ACTION_ROW_TEMPLATES,
  PROFILE_FINANCE_ROW_TEMPLATES,
  PROFILE_HEADER_DEFAULTS,
  PROFILE_LOGOUT_ROW_TEMPLATE,
} from '@/constants/profileMenu';

import { ProfileView } from './Profile.screen';
import type { ProfileViewProps } from './Profile.types';

export const ProfileScreen = memo(function ProfileScreen() {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { signOut } = useAuth();
  const { walletBalance, bonusBalance } = useWallet();
  const { visible: logoutModalVisible, show: showLogoutModal, hide: hideLogoutModal } = useModalVisible();

  const screenBg = scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#F2F3F5';
  const separatorColor = scheme === 'dark' ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)';

  const labels = useMemo(
    () => ({
      balance: i18n._(t`Баланс`),
      bonuses: i18n._(t`Бонусы`),
      packageLeft: i18n._(t`В пакете осталось`),
      myAdvertisements: i18n._(t`Мои объявления`),
      messages: i18n._(t`Сообщения`),
      notifications: i18n._(t`Уведомления`),
      paidServices: i18n._(t`Платные услуги`),
      profileSettings: i18n._(t`Настройки профиля`),
      reviews: i18n._(t`Мои отзывы`),
      payments: i18n._(t`Платежи`),
      help: i18n._(t`Помощь`),
      logout: i18n._(t`Выйти из аккаунта`),
    }),
    [i18n]
  );

  const values = useMemo(
    () => ({
      balance: `${new Intl.NumberFormat('ru-RU').format(walletBalance)} ${i18n._(t`сум`)}`,
      bonuses: `${new Intl.NumberFormat('ru-RU').format(bonusBalance)} ${i18n._(t`бонусов`)}`,
      packageLeft: i18n._(t`5 объявлений`),
    }),
    [bonusBalance, i18n, walletBalance]
  );

  const financeRows = useMemo<SettingsActionRowModel[]>(
    () =>
      PROFILE_FINANCE_ROW_TEMPLATES.map((row) => ({
        ...row,
        label: labels[row.labelKey],
        value: row.valueKey ? values[row.valueKey] : undefined,
        onPress: row.navigateTo ? () => navigation.navigate(row.navigateTo as never) : undefined,
      })),
    [labels, navigation, values]
  );

  const actionRows = useMemo<SettingsActionRowModel[]>(
    () =>
      PROFILE_ACTION_ROW_TEMPLATES.map((row) => ({
        ...row,
        label: labels[row.labelKey],
        onPress: row.navigateTo ? () => navigation.navigate(row.navigateTo as never) : undefined,
      })),
    [labels, navigation]
  );

  const logoutRows = useMemo<SettingsActionRowModel[]>(
    () => [
      {
        ...PROFILE_LOGOUT_ROW_TEMPLATE,
        label: labels[PROFILE_LOGOUT_ROW_TEMPLATE.labelKey],
        onPress: showLogoutModal,
      },
    ],
    [labels, showLogoutModal]
  );

  const onConfirmLogout = useCallback(() => {
    hideLogoutModal();
    signOut();
    void tokenManager.clearTokens('manual_logout');
  }, [hideLogoutModal, signOut]);

  const viewProps = useMemo<ProfileViewProps>(
    () => ({
      screenBg,
      name: PROFILE_HEADER_DEFAULTS.fullName,
      rating: Number.parseFloat(PROFILE_HEADER_DEFAULTS.rating),
      reviewsCount: PROFILE_HEADER_DEFAULTS.reviewsCount,
      financeRows,
      actionRows,
      logoutRows,
      separatorColor,
      bottomInset: insets.bottom,
      topInset: insets.top,
    }),
    [screenBg, financeRows, actionRows, logoutRows, separatorColor, insets.bottom, insets.top]
  );

  return (
    <>
      <ProfileView {...viewProps} />
      <ActionModal
        visible={logoutModalVisible}
        title={i18n._(t`Выйти из аккаунта?`)}
        description={i18n._(t`Вы действительно хотите завершить текущую сессию?`)}
        primaryLabel={i18n._(t`Выйти`)}
        secondaryLabel={i18n._(t`Отмена`)}
        onPrimaryPress={onConfirmLogout}
        onSecondaryPress={hideLogoutModal}
        testIDPrefix='profile-logout-modal'
      />
    </>
  );
});

