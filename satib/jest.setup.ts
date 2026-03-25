// Stabilize gesture handler imports for tests.
import 'react-native-gesture-handler/jestSetup';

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

// Used by expo-linking/expo modules; silence babel-preset-expo warning.
process.env.EXPO_OS = process.env.EXPO_OS ?? 'ios';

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
