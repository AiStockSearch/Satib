import { Platform } from 'react-native';
import Constants, { AppOwnership } from 'expo-constants';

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

type MinimalStorage = {
  getString: (key: string) => string | null;
  setString: (key: string, value: string) => void;
  removeItem: (key: string) => void;
};

function createInMemoryStorage(): MinimalStorage {
  const map = new Map<string, string>();
  return {
    getString: (key) => map.get(key) ?? null,
    setString: (key, value) => {
      map.set(key, value);
    },
    removeItem: (key) => {
      map.delete(key);
    },
  };
}

/**
 * MMKV v4 тянет NitroModules; в Expo Go кастомный native-код недоступен — `require('react-native-mmkv')`
 * падает ещё на этапе загрузки зависимостей (до надёжного catch). На web MMKV тоже не используем.
 */
function shouldUseInMemoryStorageInsteadOfMmkv(): boolean {
  if (Platform.OS === 'web') return true;
  return Constants.appOwnership === AppOwnership.Expo;
}

function createNativeStorage(id: string): MinimalStorage {
  if (shouldUseInMemoryStorageInsteadOfMmkv()) {
    return createInMemoryStorage();
  }

  try {
    // Lazy-require: dev-client / bare без пересборки native может не иметь Nitro — fallback в память.
    const mmkvModule = require('react-native-mmkv') as {
      createMMKV: (opts: { id: string }) => {
        getString: (key: string) => string | undefined;
        set: (key: string, value: string) => void;
        remove: (key: string) => void;
      };
    };
    const mmkv = mmkvModule.createMMKV({ id });
    return {
      getString: (key) => mmkv.getString(key) ?? null,
      setString: (key, value) => mmkv.set(key, value),
      removeItem: (key) => mmkv.remove(key),
    };
  } catch {
    return createInMemoryStorage();
  }
}

export function createSyncStorage(deps?: { id?: string }): ISyncStorageAdapter {
  const storage = createNativeStorage(deps?.id ?? 'syncStorage.default');

  function getString(key: string): string | null {
    return storage.getString(key);
  }

  function setString(key: string, value: string): void {
    storage.setString(key, value);
  }

  function removeItem(key: string): void {
    storage.removeItem(key);
  }

  function setJson<T>(key: string, value: T, options?: SetJsonOptions): void {
    const ttlMs = options?.ttlMs;
    const raw =
      ttlMs != null
        ? ({ t: 'ttl', expAt: Date.now() + ttlMs, v: value } satisfies JsonTtlWrapper)
        : value;

    storage.setString(key, JSON.stringify(raw));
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
