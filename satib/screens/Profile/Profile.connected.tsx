import React, { memo, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@shopify/restyle';

import { chatsApi, DETAILS_CHATS_LIST_QUERY_KEY } from '@/api/chats';
import { filesApi } from '@/api/files/filesApi';
import { useNotificationUnreadCountQuery } from '@/api/notification';
import { ActionModal } from '@/components/Modal/ActionModal';
import {
  buildProfileDisplayName,
  parseAverageRating,
  pickPrimaryAvatarUrl,
  useUserMeQuery,
} from '@/api/users';
import { usersApi } from '@/api/users/usersApi';
import { userMeQueryKey } from '@/api/users/userQueryKeys';
import { useWallet } from '@/core/react/contexts/WalletContext';
import {
  PROFILE_ACTION_ROW_TEMPLATES,
  PROFILE_FINANCE_ROW_TEMPLATES,
  PROFILE_HEADER_DEFAULTS,
  PROFILE_LOGOUT_ROW_TEMPLATE,
} from '@/constants/profileMenu';
import { useAuth } from '@/navigation/auth/AuthContext';
import type { AppStackParamList } from '@/navigation/types';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import { uiLogInfo } from '@/core/logger';

import { ProfileView } from './Profile.screen';
import type { ProfileViewProps } from './Profile.types';
import { AppRestyleTheme } from '@/theme';
import { useProfileCustomText } from './hooks/useProfileCustomText';
import { useProfileAvatarUpload } from './hooks/useProfileAvatarUpload';
import { useProfileRows } from './hooks/useProfileRows';
import { createProfileLogoutHandler } from './domain/createProfileLogoutHandler';

export const ProfileScreen = memo(function ProfileScreen() {
  React.useEffect(() => {
    uiLogInfo('ui.action', {
      actionId: 'profile.open',
      screen: 'Profile',
      target: 'Screen',
    });
  }, []);

  const { colors } = useTheme<AppRestyleTheme>();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const qc = useQueryClient();
  const { signOut, isSignedIn } = useAuth();
  const copy = useProfileCustomText();
  const meQuery = useUserMeQuery({ enabled: isSignedIn });
  const { walletBalance, bonusBalance, isBalanceError, isBalancePending } = useWallet();
  const {
    visible: logoutModalVisible,
    show: showLogoutModal,
    hide: hideLogoutModal,
  } = useModalVisible();
  const notificationUnreadQuery = useNotificationUnreadCountQuery({ enabled: isSignedIn });
  const chatsListQuery = useQuery({
    queryKey: DETAILS_CHATS_LIST_QUERY_KEY,
    queryFn: () => chatsApi.getChats({ filter: 'all', search: '' }),
    enabled: isSignedIn,
    staleTime: 10_000,
    retry: 1,
  });

  const screenBg = colors.settingsScreenCanvas;
  const separatorColor = 'transparent';
  const blockBackgroundColor = colors.settingsCardSurface;
  const blockBorderColor = colors.settingsCardBorder;

  const values = useMemo(() => {
    const packageLeft = copy.placeholders.packageLeft;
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
      balance: `${new Intl.NumberFormat('ru-RU').format(walletBalance)} ${copy.units.sum}`,
      bonuses: `${new Intl.NumberFormat('ru-RU').format(bonusBalance)} ${copy.units.bonuses}`,
      packageLeft,
    };
  }, [
    bonusBalance,
    copy.placeholders.packageLeft,
    copy.units.bonuses,
    copy.units.sum,
    isBalanceError,
    isBalancePending,
    isSignedIn,
    walletBalance,
  ]);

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

  const baseAvatarUri = useMemo(() => pickPrimaryAvatarUrl(meQuery.data), [meQuery.data]);
  const { avatarUri, onAvatarUriChange } = useProfileAvatarUpload({
    copy,
    baseAvatarUri,
    uploadFile: filesApi.uploadFile,
    updateMeAvatar: async (url) => {
      await usersApi.updateMe({ avatars: [{ url, position: 0 }] });
    },
    invalidateMe: async () => {
      await qc.invalidateQueries({ queryKey: userMeQueryKey() });
    },
  });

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

  const { financeRows, actionRows, logoutRows } = useProfileRows({
    navigation,
    copy,
    values,
    financeTemplates: PROFILE_FINANCE_ROW_TEMPLATES,
    actionTemplates: PROFILE_ACTION_ROW_TEMPLATES,
    logoutTemplate: PROFILE_LOGOUT_ROW_TEMPLATE,
    messagesBadgeCount,
    notificationsBadgeCount,
    onLogoutPress: () => {
      uiLogInfo('ui.action', {
        actionId: 'profile.logout_modal.open',
        screen: 'Profile',
        target: 'LogoutRow',
      });
      showLogoutModal();
    },
  });

  const onConfirmLogout = useMemo(
    () =>
      createProfileLogoutHandler({
        hideLogoutModal,
        signOut,
        logoutRemote: async () => {
          const [{ authApi }, { tokenManager }] = await Promise.all([
            import('@/api/auth/authApi'),
            import('@/core'),
          ]);
          await authApi.logout(tokenManager.getAuthSessionRealm());
        },
        shouldClearTokens: async () => {
          const [{ getAuthTransport }] = await Promise.all([import('@/api/config')]);
          return getAuthTransport() === 'bearer';
        },
        clearTokens: async () => {
          const [{ tokenManager }] = await Promise.all([import('@/core')]);
          await tokenManager.clearTokens('logout');
        },
      }),
    [hideLogoutModal, signOut]
  );

  const viewProps = useMemo<ProfileViewProps>(
    () => ({
      screenBg,
      name: displayName,
      rating: displayRating,
      reviewsCount: displayReviewsCount,
      avatarUri,
      onAvatarUriChange,
      financeRows,
      actionRows,
      logoutRows,
      separatorColor,
      blockBackgroundColor,
      blockBorderColor,
      bottomInset: insets.bottom,
      topInset: insets.top,
    }),
    [
      screenBg,
      displayName,
      displayRating,
      displayReviewsCount,
      avatarUri,
      onAvatarUriChange,
      financeRows,
      actionRows,
      logoutRows,
      separatorColor,
      blockBackgroundColor,
      blockBorderColor,
      insets.bottom,
      insets.top,
    ]
  );

  return (
    <>
      <ProfileView {...viewProps} />
      <ActionModal
        visible={logoutModalVisible}
        title={copy.logoutModal.title}
        description={copy.logoutModal.description}
        primaryLabel={copy.logoutModal.primaryLabel}
        secondaryLabel={copy.logoutModal.secondaryLabel}
        onPrimaryPress={onConfirmLogout}
        onSecondaryPress={hideLogoutModal}
        testIDPrefix='profile-logout-modal'
      />
    </>
  );
});
