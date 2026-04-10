import type { NavigationProp } from '@react-navigation/native';

import { APP_ROUTER } from '@/constants/ROUTER';

import { rootNavigationRef } from '@/navigation/navigationRef';

import type { AppStackParamList } from './types';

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
  params: OpenChatDialogParams
): void {
  if (rootNavigationRef.isReady()) {
    rootNavigationRef.navigate(
      'App',
      {
        screen: APP_ROUTER.Chats,
        params: {
          screen: APP_ROUTER.ChatDialog,
          params,
        },
      } as never
    );
    return;
  }
  navigation.navigate(APP_ROUTER.Chats, {
    screen: APP_ROUTER.ChatDialog,
    params,
  });
}
