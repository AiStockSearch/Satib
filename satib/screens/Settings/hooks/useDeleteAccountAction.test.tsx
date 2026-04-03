/* eslint-disable lingui/no-unlocalized-strings */
import { act, renderHook } from '@testing-library/react-native';

import { getAuthTransport } from '@/api/config';
import { tokenManager } from '@/core';

import { useDeleteAccountAction } from './useDeleteAccountAction';

jest.mock('@/api/config', () => ({
  ...jest.requireActual<typeof import('@/api/config')>('@/api/config'),
  getAuthTransport: jest.fn(),
}));

jest.mock('@/core', () => ({
  tokenManager: { clearTokens: jest.fn(async () => undefined) },
}));

describe('useDeleteAccountAction', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const logger = {
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  };

  it('does nothing when userId is missing', async () => {
    (getAuthTransport as jest.Mock).mockReturnValue('bearer');
    const deleteAccount = jest.fn(async () => undefined);
    const signOut = jest.fn();
    const onCloseConfirm = jest.fn();

    const { result } = renderHook(() =>
      useDeleteAccountAction({
        userId: null,
        isPending: false,
        deleteAccount,
        signOut,
        onCloseConfirm,
        logger,
      })
    );

    await act(async () => {
      await result.current.onConfirmDelete();
    });

    expect(deleteAccount).not.toHaveBeenCalled();
    expect(signOut).not.toHaveBeenCalled();
    expect(onCloseConfirm).not.toHaveBeenCalled();
    expect(tokenManager.clearTokens).not.toHaveBeenCalled();
  });

  it('calls onDeleteError when delete request fails', async () => {
    (getAuthTransport as jest.Mock).mockReturnValue('bearer');
    const deleteAccount = jest.fn(async () => {
      throw new Error('delete-failed');
    });
    const signOut = jest.fn();
    const onCloseConfirm = jest.fn();
    const onDeleteError = jest.fn();

    const { result } = renderHook(() =>
      useDeleteAccountAction({
        userId: 'user-1',
        isPending: false,
        deleteAccount,
        signOut,
        onCloseConfirm,
        onDeleteError,
        logger,
      })
    );

    await act(async () => {
      await result.current.onConfirmDelete();
    });

    expect(onCloseConfirm).toHaveBeenCalledTimes(1);
    expect(onDeleteError).toHaveBeenCalledTimes(1);
    expect(onDeleteError.mock.calls[0][0]).toBeInstanceOf(Error);
    expect(signOut).not.toHaveBeenCalled();
    expect(tokenManager.clearTokens).not.toHaveBeenCalled();
  });
});

