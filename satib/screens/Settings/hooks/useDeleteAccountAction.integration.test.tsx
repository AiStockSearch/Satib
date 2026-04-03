/* eslint-disable lingui/no-unlocalized-strings */
import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { act, renderHook } from '@testing-library/react-native';

import { createTokenManager } from '@/core/auth';
import type { ISecureStorageAdapter } from '@/core/storage';

import { useDeleteAccountAction } from './useDeleteAccountAction';

describe('useDeleteAccountAction integration', () => {
  function createInMemorySecureStorage(): ISecureStorageAdapter {
    const store = new Map<string, string>();
    return {
      getItem: async (key) => store.get(key) ?? null,
      setItem: async (key, value) => {
        store.set(key, value);
      },
      removeItem: async (key) => {
        store.delete(key);
      },
    };
  }

  it('bearer: deletes user and clears tokens from token store', async () => {
    const http = axios.create();
    const mock = new MockAdapter(http);
    mock.onDelete('/users/user-1').reply(200);
    mock.onPost('/auth/site/logout').reply(200);

    const secureStorage = createInMemorySecureStorage();
    const tm = createTokenManager({ secureStorage });
    await tm.setTokens({ accessToken: 'access-1', refreshToken: 'refresh-1' });
    expect(tm.getAccessToken()).toBe('access-1');

    const deleteAccount = async (userId: string) => {
      await http.delete(`/users/${encodeURIComponent(userId)}`);
    };
    const logoutAction = async () => {
      await http.post('/auth/site/logout');
    };
    const signOut = jest.fn();
    const onCloseConfirm = jest.fn();

    const { result } = renderHook(() =>
      useDeleteAccountAction({
        userId: 'user-1',
        isPending: false,
        deleteAccount,
        signOut,
        onCloseConfirm,
        tokenStore: tm,
        logoutAction,
      })
    );

    await act(async () => {
      await result.current.onConfirmDelete();
    });

    expect(signOut).toHaveBeenCalledTimes(1);
    expect(onCloseConfirm).toHaveBeenCalledTimes(1);
    expect(tm.getAccessToken()).toBeNull();
    expect(mock.history.delete).toHaveLength(1);
    expect(mock.history.delete[0].url).toBe('/users/user-1');
  });

  it('always performs logout request and clears tokens', async () => {
    const http = axios.create();
    const mock = new MockAdapter(http);
    mock.onDelete('/users/user-1').reply(200);
    mock.onPost('/auth/site/logout').reply(200);

    const secureStorage = createInMemorySecureStorage();
    const tm = createTokenManager({ secureStorage });
    await tm.setTokens({ accessToken: 'access-2', refreshToken: 'refresh-2' });
    expect(tm.getAccessToken()).toBe('access-2');

    const deleteAccount = async (userId: string) => {
      await http.delete(`/users/${encodeURIComponent(userId)}`);
    };
    const logoutAction = async () => {
      await http.post('/auth/site/logout');
    };
    const signOut = jest.fn();
    const onCloseConfirm = jest.fn();

    const { result } = renderHook(() =>
      useDeleteAccountAction({
        userId: 'user-1',
        isPending: false,
        deleteAccount,
        signOut,
        onCloseConfirm,
        tokenStore: tm,
        logoutAction,
      })
    );

    await act(async () => {
      await result.current.onConfirmDelete();
    });

    expect(signOut).toHaveBeenCalledTimes(1);
    expect(onCloseConfirm).toHaveBeenCalledTimes(1);
    expect(tm.getAccessToken()).toBeNull();
    expect(mock.history.delete).toHaveLength(1);
    expect(mock.history.delete[0].url).toBe('/users/user-1');
    expect(mock.history.post).toHaveLength(1);
    expect(mock.history.post[0].url).toBe('/auth/site/logout');
  });
});

