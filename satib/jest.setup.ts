// Stabilize gesture handler imports for tests.
import 'react-native-gesture-handler/jestSetup';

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
