/* eslint-env node */
/**
 * Must be **first** in `setupFiles` (see `jest.config.cjs`: prepend before `jest-expo` preset entries).
 * Otherwise `jest-expo` setup loads `expo-modules-core` before `EXPO_OS` exists.
 */
process.env.EXPO_OS = process.env.EXPO_OS || 'ios';
