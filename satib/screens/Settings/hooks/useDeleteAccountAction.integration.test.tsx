/* eslint-disable lingui/no-unlocalized-strings */
import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { act, renderHook } from '@testing-library/react-native';

import { createTokenManager } from '@/core/auth/TokenManager';
import type { ISecureStorageAdapter } from '@/core/storage/SecureStorageAdapter';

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

    const secureStorage = createInMemorySecureStorage();
    const tm = createTokenManager({ secureStorage });
    await tm.setTokens({ accessToken: 'access-1', refreshToken: 'refresh-1' });
    expect(tm.getAccessToken()).toBe('access-1');

    const deleteAccount = async (userId: string) => {
      await http.delete(`/users/${encodeURIComponent(userId)}`);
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
        transportResolver: () => 'bearer',
        tokenStore: tm,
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

  it('cookie: deletes user and does not clear token store in this hook', async () => {
    const http = axios.create();
    const mock = new MockAdapter(http);
    mock.onDelete('/users/user-1').reply(200);
    mock.onPost('/auth/logout').reply(200);

    const secureStorage = createInMemorySecureStorage();
    const tm = createTokenManager({ secureStorage });
    await tm.setTokens({ accessToken: 'access-cookie', refreshToken: 'refresh-cookie' });
    expect(tm.getAccessToken()).toBe('access-cookie');

    const deleteAccount = async (userId: string) => {
      await http.delete(`/users/${encodeURIComponent(userId)}`);
    };
    const signOut = jest.fn();
    const onCloseConfirm = jest.fn();
    const clearCookieJar = jest.fn(async () => undefined);
    const cookieSessionCleanup = async () => {
      await http.post('/auth/logout');
      await clearCookieJar();
    };

    const { result } = renderHook(() =>
      useDeleteAccountAction({
        userId: 'user-1',
        isPending: false,
        deleteAccount,
        signOut,
        onCloseConfirm,
        transportResolver: () => 'cookie',
        tokenStore: tm,
        cookieSessionCleanup,
      })
    );

    await act(async () => {
      await result.current.onConfirmDelete();
    });

    expect(signOut).toHaveBeenCalledTimes(1);
    expect(onCloseConfirm).toHaveBeenCalledTimes(1);
    expect(mock.history.post).toHaveLength(1);
    expect(mock.history.post[0].url).toBe('/auth/logout');
    expect(clearCookieJar).toHaveBeenCalledTimes(1);
    expect(tm.getAccessToken()).toBe('access-cookie');
    expect(mock.history.delete).toHaveLength(1);
    expect(mock.history.delete[0].url).toBe('/users/user-1');
  });
});

