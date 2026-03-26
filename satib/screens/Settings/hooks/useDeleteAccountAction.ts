import { useCallback } from 'react';

import { getAuthTransport, type AuthTransport } from '@/api/config';
import { tokenManager, type ITokenManager } from '@/core/auth/TokenManager';
import type { ILogger } from '@/core/logger/Logger';

export type UseDeleteAccountActionDeps = {
  userId: string | null | undefined;
  isPending: boolean;
  deleteAccount: (userId: string) => Promise<void>;
  signOut: () => void;
  onCloseConfirm: () => void;
  logger?: Pick<ILogger, 'info' | 'warn' | 'error'>;
  transportResolver?: () => AuthTransport;
  tokenStore?: Pick<ITokenManager, 'clearTokens'>;
  cookieSessionCleanup?: () => Promise<void>;
  onDeleteError?: (error: unknown) => void;
};

export function useDeleteAccountAction(deps: UseDeleteAccountActionDeps) {
  const { userId, isPending, deleteAccount, signOut, onCloseConfirm, logger, onDeleteError } = deps;
  const transportResolver = deps.transportResolver ?? getAuthTransport;
  const tokenStore = deps.tokenStore ?? tokenManager;
  const cookieSessionCleanup =
    deps.cookieSessionCleanup ??
    (async () => {
      const { authApi } = await import('@/api/auth/authApi');
      await authApi.logout();
    });

  const onConfirmDelete = useCallback(async () => {
    const id = userId;
    const transport = transportResolver();

    logger?.info('delete_account.confirm.attempt', {
      transport,
      hasUserId: Boolean(id),
      isPending,
    });

    if (!id || isPending) {
      logger?.warn('delete_account.confirm.blocked', {
        transport,
        hasUserId: Boolean(id),
        isPending,
      });
      return;
    }

    try {
      await deleteAccount(id);
      onCloseConfirm();
      if (transport === 'cookie') {
        try {
          await cookieSessionCleanup();
        } catch {
          logger?.warn('delete_account.cookie_session_cleanup.error', {
            transport,
          });
        }
      }
      signOut();
      if (transport === 'bearer') {
        await tokenStore.clearTokens('delete-account');
      }

      logger?.info('delete_account.confirm.success', {
        transport,
        clearedTokens: transport === 'bearer',
      });
    } catch (error) {
      onCloseConfirm();
      onDeleteError?.(error);
      logger?.error('delete_account.confirm.error', {
        transport,
      });
    }
  }, [
    cookieSessionCleanup,
    deleteAccount,
    isPending,
    logger,
    onCloseConfirm,
    signOut,
    tokenStore,
    transportResolver,
    userId,
    onDeleteError,
  ]);

  return {
    onConfirmDelete,
  };
}

