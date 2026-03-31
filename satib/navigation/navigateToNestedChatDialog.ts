import type { NavigationProp } from '@react-navigation/native';

import { APP_ROUTER } from '@/constants/ROUTER';

import type { AppStackParamList } from './types';

export type OpenChatDialogParams = {
  chatId: string;
  title: string;
};

/**
 * Открыть экран чата из корневого App Stack (например с Details): переход на вкладку Chats и вложенный ChatDialog.
 */
export function navigateToNestedChatDialog(
  navigation: NavigationProp<AppStackParamList>,
  params: OpenChatDialogParams
): void {
  navigation.navigate(APP_ROUTER.Chats, {
    screen: APP_ROUTER.ChatDialog,
    params,
  });
}
