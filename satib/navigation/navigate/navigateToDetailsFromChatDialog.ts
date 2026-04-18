import { APP_ROUTER } from '@/constants/ROUTER';
import type { RootStackParamList } from '@/navigation/types';
import { rootNavigationRef } from '@/navigation/addons/navigationRef';

export type NavigateToDetailsFromChatDialogParams = {
  itemId: string;
  title?: string;
};

/**
 * Переход из вложенного диалога чата на Details (App stack).
 * Используем `rootNavigationRef` чтобы избежать ad-hoc `getParent()?.navigate(...)`.
 */
export function navigateToDetailsFromChatDialog(params: NavigateToDetailsFromChatDialogParams): void {
  if (!rootNavigationRef.isReady()) return;
  const appParams: RootStackParamList['App'] = {
    screen: APP_ROUTER.Details,
    params,
  };
  rootNavigationRef.navigate('App', appParams);
}

