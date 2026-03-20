import { createMMKV, type MMKV } from 'react-native-mmkv';

type JsonTtlWrapper = {
  t: 'ttl';
  expAt: number; // epoch ms
  v: unknown;
};

export type SetJsonOptions = {
  ttlMs?: number;
};

export interface ISyncStorageAdapter {
  getString(key: string): string | null;
  setString(key: string, value: string): void;
  removeItem(key: string): void;

  setJson<T>(key: string, value: T, options?: SetJsonOptions): void;
  getJson<T>(key: string): T | null;
}

export function createSyncStorage(deps?: { id?: string }): ISyncStorageAdapter {
  const mmkv: MMKV = createMMKV({ id: deps?.id ?? 'syncStorage.default' });

  function getString(key: string): string | null {
    return mmkv.getString(key) ?? null;
  }

  function setString(key: string, value: string): void {
    mmkv.set(key, value);
  }

  function removeItem(key: string): void {
    mmkv.remove(key);
  }

  function setJson<T>(key: string, value: T, options?: SetJsonOptions): void {
    const ttlMs = options?.ttlMs;
    const raw =
      ttlMs != null
        ? ({ t: 'ttl', expAt: Date.now() + ttlMs, v: value } satisfies JsonTtlWrapper)
        : value;

    mmkv.set(key, JSON.stringify(raw));
  }

  function getJson<T>(key: string): T | null {
    const raw = getString(key);
    if (!raw) return null;

    try {
      const parsed: unknown = JSON.parse(raw);

      const wrapper = parsed as Partial<JsonTtlWrapper> | null;
      if (
        wrapper &&
        typeof wrapper === 'object' &&
        wrapper.t === 'ttl' &&
        typeof wrapper.expAt === 'number'
      ) {
        if (Date.now() >= wrapper.expAt) {
          removeItem(key);
          return null;
        }

        return wrapper.v as T;
      }

      return parsed as T;
    } catch {
      // Если данные испорчены/не JSON — не падаем, а очищаем ключ.
      removeItem(key);
      return null;
    }
  }

  return {
    getString,
    setString,
    removeItem,
    setJson,
    getJson,
  };
}
