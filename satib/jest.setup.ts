// Stabilize gesture handler imports for tests.
import 'react-native-gesture-handler/jestSetup';

import { __resetBottomTabsVisibilityLockForTests } from '@/utils/bottomTabsVisibilityLock';

afterEach(() => {
  __resetBottomTabsVisibilityLockForTests();
});

// Some expo/axios URL utilities require TextEncoder in Jest (jsdom).
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { TextEncoder, TextDecoder } = require('util');
// eslint-disable-next-line @typescript-eslint/no-explicit-any
globalThis.TextEncoder = globalThis.TextEncoder ?? (TextEncoder as any);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
globalThis.TextDecoder = globalThis.TextDecoder ?? (TextDecoder as any);

// StatusBar (через Modal) ожидает пару setImmediate/clearImmediate; в части Jest-окружений их нет.
const g = globalThis as typeof globalThis & {
  setImmediate?: (cb: () => void) => number;
  clearImmediate?: (id: number) => void;
};
if (typeof g.clearImmediate !== 'function') {
  const handles = new Map<number, ReturnType<typeof setTimeout>>();
  let nextId = 1;
  g.setImmediate = (cb: () => void) => {
    const id = nextId++;
    handles.set(
      id,
      setTimeout(() => {
        handles.delete(id);
        cb();
      }, 0),
    );
    return id;
  };
  g.clearImmediate = (id: number) => {
    const t = handles.get(id);
    if (t !== undefined) clearTimeout(t);
    handles.delete(id);
  };
}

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

// react-native-reanimated-carousel uses native/reanimated internals; mock it for Jest.
jest.mock('react-native-reanimated-carousel', () => {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const React = require('react');
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { View } = require('react-native');

  function MockCarousel({
    data,
    renderItem,
  }: {
    data: unknown[];
    renderItem?: (args: { item: unknown; index: number }) => React.ReactNode;
  }) {
    return React.createElement(
      View,
      { testID: 'reanimated-carousel-mock' },
      Array.isArray(data) && typeof renderItem === 'function'
        ? data.map((item, index) => React.createElement(View, { key: String(index) }, renderItem({ item, index })))
        : null,
    );
  }

  return { __esModule: true, default: MockCarousel };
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
  return {
    SafeAreaProvider: ({ children }: { children: import('react').ReactNode }) => children,
    SafeAreaView: ({ children }: { children: import('react').ReactNode }) => children,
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

jest.mock('expo-location', () => {
  return {
    __esModule: true,
    reverseGeocodeAsync: jest.fn(async () => [
      {
        city: 'Москва',
        street: 'Тверская улица',
        name: '1',
        region: 'Москва',
        country: 'Россия',
      },
    ]),
    hasServicesEnabledAsync: jest.fn(async () => true),
    requestForegroundPermissionsAsync: jest.fn(async () => ({ status: 'granted' })),
    PermissionStatus: { GRANTED: 'granted' },
    Accuracy: { Balanced: 3 },
    getCurrentPositionAsync: jest.fn(async () => ({ coords: { latitude: 55.75, longitude: 37.61 } })),
  };
});

// Maps are native TurboModules; mock for Jest (CreateListing step 1, CategoryFiltersMapPicker, …).
jest.mock('react-native-yamap', () => {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const React = require('react');
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { View } = require('react-native');
  const MockMap = React.forwardRef(
    ({ children, ...props }: { children?: unknown }, _ref: unknown) =>
      React.createElement(View, props, children),
  );
  MockMap.init = jest.fn().mockResolvedValue(undefined);
  const MockMarker = ({ children, ...props }: { children?: unknown }) =>
    React.createElement(View, props, children);
  return {
    __esModule: true,
    default: MockMap,
    Marker: MockMarker,
    Animation: { SMOOTH: 0, LINEAR: 1 },
  };
});

jest.mock('react-native-maps', () => {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const React = require('react');
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { View } = require('react-native');
  const MockMap = React.forwardRef(
    ({ children, ...props }: { children?: unknown }, _ref: unknown) =>
      React.createElement(View, props, children),
  );
  const MockMarker = ({ children, ...props }: { children?: unknown }) =>
    React.createElement(View, props, children);
  return {
    __esModule: true,
    default: MockMap,
    Marker: MockMarker,
    PROVIDER_GOOGLE: 'google',
  };
});

// RNFirebase is native-only; mock it for Jest.
jest.mock('@react-native-firebase/app', () => ({}));

jest.mock('@react-native-firebase/crashlytics', () => {
  const mock = {
    isCrashlyticsCollectionEnabled: true,
    setCrashlyticsCollectionEnabled: jest.fn(async () => undefined),
    log: jest.fn(() => undefined),
    recordError: jest.fn(() => undefined),
    setUserId: jest.fn(async () => undefined),
    setAttributes: jest.fn(async () => undefined),
  };
  return {
    __esModule: true,
    default: () => mock,
    crashlytics: () => mock,
  };
});

// Fail-fast on any unexpected network access in unit/integration tests.
// Tests that intentionally use fetch should override `globalThis.fetch` locally.
globalThis.fetch = jest.fn(async (...args: unknown[]) => {
  const url = args[0];
  const init = args[1] as { method?: string } | undefined;
  const method = init?.method ?? 'GET';
  throw new Error(
    `Unexpected network request in Jest via fetch: ${String(method)} ${String(url)}. ` +
      `Mock fetch/axios (or inject authenticatedFetch) in the test.`,
  );
}) as unknown as typeof fetch;
