import type { NavigationProp } from '@react-navigation/native';
import { CommonActions } from '@react-navigation/native';

import { APP_ROUTER } from '@/constants/ROUTER';

import { rootNavigationRef } from '@/navigation/addons/navigationRef';
import { createAuthGate } from '@/navigation/auth/authGate';

import type { AppStackParamList, RootStackParamList } from '../types';

export type OpenChatDialogParams = {
  chatId: string;
  title: string;
  /** Id объявления для перехода из шапки диалога на Details. */
  listingId?: string;
  /** Optional per-chat local/server flag: current user blocked peer. */
  blockedByMe?: boolean;
};

/**
 * Открыть экран чата из App Stack (Details и т.д.): Chats → ChatDialog.
 * Через `rootNavigationRef` — как при открытии из пушей; надёжнее для вложенного стека, чем `navigation.navigate` с некоторых экранов.
 */
export function navigateToNestedChatDialog(
  navigation: NavigationProp<AppStackParamList>,
  params: OpenChatDialogParams,
  options?: { isSignedIn?: boolean }
): void {
  const authGate = createAuthGate({
    isSignedIn: options?.isSignedIn !== false,
    navigateToAuth: () => {
      if (!rootNavigationRef.isReady()) {
        navigation.dispatch(CommonActions.navigate('Auth'));
        return;
      }
      rootNavigationRef.dispatch(CommonActions.navigate('Auth'));
    },
  });
  let handled = false;
  authGate.guardRoute(APP_ROUTER.Chats, () => {
    handled = true;
  });
  if (!handled) return;

  if (rootNavigationRef.isReady()) {
    const appParams: RootStackParamList['App'] = {
      screen: APP_ROUTER.Chats,
      params: {
        screen: APP_ROUTER.ChatDialog,
        params,
      },
    };
    rootNavigationRef.navigate('App', appParams);
    return;
  }
  navigation.navigate(APP_ROUTER.Chats, {
    screen: APP_ROUTER.ChatDialog,
    params,
  });
}
