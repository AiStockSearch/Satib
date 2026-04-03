import * as SecureStore from 'expo-secure-store';

/**
 * SecureStore key space for secrets.
 *
 * MVP (RFC token-management): accessToken, refreshToken.
 */
export const SECURE_STORAGE_KEYS = {
  // Namespace предотвращает коллизии ключей при росте списка секретов.
  // Expo SecureStore разрешает только [a-zA-Z0-9._-], поэтому без "/" и "@".
  accessToken: 'carelink.secure.accessToken',
  refreshToken: 'carelink.secure.refreshToken',
  /** 'site' | 'admin' — какой refresh/logout использовать (см. authEndpoints). */
  authSessionRealm: 'carelink.secure.authSessionRealm',
} as const;

export type SecureStorageKey = (typeof SECURE_STORAGE_KEYS)[keyof typeof SECURE_STORAGE_KEYS];

export interface ISecureStorageAdapter {
  getItem(key: SecureStorageKey): Promise<string | null>;
  setItem(key: SecureStorageKey, value: string): Promise<void>;
  removeItem(key: SecureStorageKey): Promise<void>;
}

export class SecureStorageAdapter implements ISecureStorageAdapter {
  async getItem(key: SecureStorageKey): Promise<string | null> {
    return SecureStore.getItemAsync(key);
  }

  async setItem(key: SecureStorageKey, value: string): Promise<void> {
    await SecureStore.setItemAsync(key, value);
  }

  async removeItem(key: SecureStorageKey): Promise<void> {
    await SecureStore.deleteItemAsync(key);
  }
}
