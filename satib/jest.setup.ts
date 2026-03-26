// Stabilize gesture handler imports for tests.
import 'react-native-gesture-handler/jestSetup';

// Some expo/axios URL utilities require TextEncoder in Jest (jsdom).
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { TextEncoder, TextDecoder } = require('util');
// eslint-disable-next-line @typescript-eslint/no-explicit-any
global.TextEncoder = global.TextEncoder ?? (TextEncoder as any);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
global.TextDecoder = global.TextDecoder ?? (TextDecoder as any);

// Prevent react-native-worklets native init in Jest.
// Reanimated mock expects some helpers to exist.
jest.mock('react-native-worklets', () => ({
  createSerializable: (value: unknown) => value,
  makeShareableCloneRecursive: (value: unknown) => value,
  serializableMappingCache: new Map(),
  scheduleOnUI: (worklet: (...args: unknown[]) => unknown) => {
    return (...args: unknown[]) => worklet(...args);
  },
  runOnUI: (worklet: (...args: unknown[]) => unknown) => {
    return (...args: unknown[]) => worklet(...args);
  },
}));

// Reanimated is heavily used by modals/bottom-sheets; use a stable mock in Jest.
jest.mock('react-native-reanimated', () => {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const Reanimated = require('react-native-reanimated/mock');
  // Some libs expect `call` to exist.
  Reanimated.default.call = () => undefined;
  return Reanimated;
});

jest.mock('react-native-reanimated/src/Animated', () => {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  return require('react-native-reanimated/mock');
});

jest.mock('expo-notifications/build/NotificationsHandler', () => ({
  setNotificationHandler: jest.fn(),
}));

jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  addNotificationReceivedListener: jest.fn(() => ({ remove: jest.fn() })),
  addNotificationResponseReceivedListener: jest.fn(() => ({ remove: jest.fn() })),
  addPushTokenListener: jest.fn(() => ({ remove: jest.fn() })),
  getPermissionsAsync: jest.fn(async () => ({
    status: 'granted',
    granted: true,
    canAskAgain: false,
    expires: 'never',
  })),
  requestPermissionsAsync: jest.fn(async () => ({
    status: 'granted',
    granted: true,
    canAskAgain: false,
    expires: 'never',
  })),
  scheduleNotificationAsync: jest.fn(async () => 'mock-notification-id'),
  getExpoPushTokenAsync: jest.fn(async () => ({ data: 'mock-expo-token', type: 'expo' })),
}));

// Safe area is provided by native runtime; mock for Jest.
jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  return {
    SafeAreaProvider: ({ children }: { children: React.ReactNode }) => children,
    SafeAreaView: ({ children }: { children: React.ReactNode }) => children,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

// Used by expo-linking/expo modules; silence babel-preset-expo warning.
process.env.EXPO_OS = process.env.EXPO_OS ?? 'ios';

// Axios clients (authApi/usersApi) validate this at module load in Jest.
process.env.EXPO_PUBLIC_SATIB_SERVER_API_URL =
  process.env.EXPO_PUBLIC_SATIB_SERVER_API_URL ?? 'https://dev.satib.test';

// react-native-mmkv is a native module; mock it for Jest to keep unit tests deterministic.
jest.mock('react-native-mmkv', () => {
  const mockStore = new Map<string, string>();

  return {
    createMMKV: jest.fn(() => ({
      set: (key: string, value: unknown) => {
        if (typeof value === 'string') mockStore.set(key, value);
        else mockStore.set(key, JSON.stringify(value));
      },
      getString: (key: string) => mockStore.get(key),
      getNumber: (key: string) => {
        const v = mockStore.get(key);
        if (v == null) return undefined;
        const n = Number(v);
        return Number.isFinite(n) ? n : undefined;
      },
      remove: (key: string) => mockStore.delete(key),
    })),
  };
});

// Native cookie manager isn't available in Jest; mock it.
jest.mock('@react-native-cookies/cookies', () => ({
  __esModule: true,
  default: {
    setFromResponse: jest.fn(async () => undefined),
    clearAll: jest.fn(async () => true),
  },
}));

// Fail-fast on any unexpected network access in unit/integration tests.
// Tests that intentionally use fetch should override `global.fetch` locally.
global.fetch = jest.fn(async (...args: unknown[]) => {
  const url = args[0];
  const init = args[1] as { method?: string } | undefined;
  const method = init?.method ?? 'GET';
  throw new Error(
    `Unexpected network request in Jest via fetch: ${String(method)} ${String(url)}. ` +
      `Mock fetch/axios (or inject authenticatedFetch) in the test.`,
  );
}) as unknown as typeof fetch;
