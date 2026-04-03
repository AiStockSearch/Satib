import { useCallback } from 'react';

import { tokenManager, type ITokenManager } from '@/core';
import type { ILogger } from '@/core/logger';

export type UseDeleteAccountActionDeps = {
  userId: string | null | undefined;
  isPending: boolean;
  deleteAccount: (userId: string) => Promise<void>;
  signOut: () => void;
  onCloseConfirm: () => void;
  logger?: Pick<ILogger, 'info' | 'warn' | 'error'>;
  tokenStore?: Pick<ITokenManager, 'clearTokens' | 'getAuthSessionRealm'>;
  logoutAction?: (realm: ReturnType<ITokenManager['getAuthSessionRealm']>) => Promise<void>;
  onDeleteError?: (error: unknown) => void;
};

export function useDeleteAccountAction(deps: UseDeleteAccountActionDeps) {
  const { userId, isPending, deleteAccount, signOut, onCloseConfirm, logger, onDeleteError } = deps;
  const tokenStore = deps.tokenStore ?? tokenManager;
  const logoutAction =
    deps.logoutAction ??
    (async (realm) => {
      const { authApi } = await import('@/api/auth/authApi');
      await authApi.logout(realm);
    });

  const onConfirmDelete = useCallback(async () => {
    const id = userId;

    logger?.info('delete_account.confirm.attempt', {
      hasUserId: Boolean(id),
      isPending,
    });

    if (!id || isPending) {
      logger?.warn('delete_account.confirm.blocked', {
        hasUserId: Boolean(id),
        isPending,
      });
      return;
    }

    try {
      await deleteAccount(id);
      onCloseConfirm();
      await logoutAction(tokenStore.getAuthSessionRealm());
      signOut();
      await tokenStore.clearTokens('delete-account');

      logger?.info('delete_account.confirm.success', {
        clearedTokens: true,
      });
    } catch (error) {
      onCloseConfirm();
      onDeleteError?.(error);
      logger?.error('delete_account.confirm.error');
    }
  }, [
    deleteAccount,
    isPending,
    logger,
    onCloseConfirm,
    signOut,
    tokenStore,
    logoutAction,
    userId,
    onDeleteError,
  ]);

  return {
    onConfirmDelete,
  };
}

