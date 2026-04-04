import React, { memo, useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { chatsApi, DETAILS_CHATS_LIST_QUERY_KEY } from '@/api/chats';
import { useNotificationUnreadCountQuery } from '@/api/notification';
import { ActionModal } from '@/components/Modal/ActionModal';
import type { SettingsActionRowModel } from '@/components/Molecules/SettingsActionRow';
import {
  buildProfileDisplayName,
  parseAverageRating,
  useUserMeQuery,
} from '@/api/users';
import { useWallet } from '@/core/react/contexts/WalletContext';
import {
  PROFILE_ACTION_ROW_TEMPLATES,
  PROFILE_FINANCE_ROW_TEMPLATES,
  PROFILE_HEADER_DEFAULTS,
  PROFILE_LOGOUT_ROW_TEMPLATE,
} from '@/constants/profileMenu';
import { useAuth } from '@/navigation/auth/AuthContext';
import { useModalVisible } from '@/wrapper/Modal/action.modal';

import { ProfileView } from './Profile.screen';
import type { ProfileViewProps } from './Profile.types';
import { AppRestyleTheme } from '@/theme';

export const ProfileScreen = memo(function ProfileScreen() {
  const { i18n } = useLingui();
  const { colors } = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { signOut, isSignedIn } = useAuth();
  const meQuery = useUserMeQuery({ enabled: isSignedIn });
  const { walletBalance, bonusBalance, isBalanceError, isBalancePending } = useWallet();
  const { visible: logoutModalVisible, show: showLogoutModal, hide: hideLogoutModal } = useModalVisible();
  const notificationUnreadQuery = useNotificationUnreadCountQuery({ enabled: isSignedIn });
  const chatsListQuery = useQuery({
    queryKey: DETAILS_CHATS_LIST_QUERY_KEY,
    queryFn: () => chatsApi.getChats({ filter: 'all', search: '' }),
    enabled: isSignedIn,
    staleTime: 10_000,
    retry: 1,
  });

  const screenBg = colors.settingsScreenCanvas;
  const separatorColor = colors.settingsRowSeparator;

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

  const values = useMemo(() => {
    const packageLeft = i18n._(t`5 объявлений`);
    if (isBalanceError) {
      return { balance: '—', bonuses: '—', packageLeft };
    }
    if (isSignedIn && isBalancePending) {
      return {
        balance: '…',
        bonuses: '…',
        packageLeft,
      };
    }
    return {
      balance: `${new Intl.NumberFormat('ru-RU').format(walletBalance)} ${i18n._(t`сум`)}`,
      bonuses: `${new Intl.NumberFormat('ru-RU').format(bonusBalance)} ${i18n._(t`бонусов`)}`,
      packageLeft,
    };
  }, [bonusBalance, i18n, isBalanceError, isBalancePending, isSignedIn, walletBalance]);

  const displayName = useMemo(() => {
    const built = buildProfileDisplayName(meQuery.data);
    if (built) return built;
    if (meQuery.isError) return '—';
    return PROFILE_HEADER_DEFAULTS.fullName;
  }, [meQuery.data, meQuery.isError]);

  const displayRating = useMemo(() => {
    if (meQuery.data?.averageRating != null) {
      return parseAverageRating(meQuery.data.averageRating);
    }
    if (meQuery.isError) return 0;
    return Number.parseFloat(PROFILE_HEADER_DEFAULTS.rating);
  }, [meQuery.data, meQuery.isError]);

  const displayReviewsCount = meQuery.data?.totalReviews ?? PROFILE_HEADER_DEFAULTS.reviewsCount;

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

  const messagesBadgeCount = useMemo(() => {
    if (!isSignedIn) return undefined;
    const list = chatsListQuery.data;
    if (list == null) return undefined;
    const n = list.filter((c) => c.isUnread).length;
    return n > 0 ? n : undefined;
  }, [chatsListQuery.data, isSignedIn]);

  const notificationsBadgeCount = useMemo(() => {
    if (!isSignedIn) return undefined;
    const c = notificationUnreadQuery.data?.count;
    if (c == null) return undefined;
    return c > 0 ? c : undefined;
  }, [isSignedIn, notificationUnreadQuery.data?.count]);

  const actionRows = useMemo<SettingsActionRowModel[]>(
    () =>
      PROFILE_ACTION_ROW_TEMPLATES.map((row) => {
        const base: SettingsActionRowModel = {
          ...row,
          label: labels[row.labelKey],
          onPress: row.navigateTo ? () => navigation.navigate(row.navigateTo as never) : undefined,
        };
        if (row.id === 'messages') {
          return { ...base, badgeCount: messagesBadgeCount };
        }
        if (row.id === 'notifications') {
          return { ...base, badgeCount: notificationsBadgeCount };
        }
        return base;
      }),
    [labels, messagesBadgeCount, navigation, notificationsBadgeCount]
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
    // UI should exit immediately; network cleanup happens in background.
    signOut();
    void (async () => {
      const [{ authApi }, { getAuthTransport }, { tokenManager }] = await Promise.all([
        import('@/api/auth/authApi'),
        import('@/api/config'),
        import('@/core'),
      ]);

      try {
        await authApi.logout(tokenManager.getAuthSessionRealm());
      } finally {
        if (getAuthTransport() === 'bearer') {
          await tokenManager.clearTokens('logout');
        }
      }
    })();
  }, [hideLogoutModal, signOut]);

  const viewProps = useMemo<ProfileViewProps>(
    () => ({
      screenBg,
      name: displayName,
      rating: displayRating,
      reviewsCount: displayReviewsCount,
      financeRows,
      actionRows,
      logoutRows,
      separatorColor,
      bottomInset: insets.bottom,
      topInset: insets.top,
    }),
    [
      screenBg,
      displayName,
      displayRating,
      displayReviewsCount,
      financeRows,
      actionRows,
      logoutRows,
      separatorColor,
      insets.bottom,
      insets.top,
    ]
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
