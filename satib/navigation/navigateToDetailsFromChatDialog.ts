import { APP_ROUTER } from '@/constants/ROUTER';
import type { RootStackParamList } from '@/navigation/types';
import { rootNavigationRef } from '@/navigation/navigationRef';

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

  const rootKey: keyof RootStackParamList = 'App';
  rootNavigationRef.navigate(
    rootKey,
    {
      screen: APP_ROUTER.Details,
      params,
    } as never
  );
}

