/* eslint-env node */
const expoPreset = require('jest-expo/jest-preset');

/** @type {import('jest').Config} */
module.exports = {
  ...expoPreset,
  testEnvironment: 'allure-jest/jsdom',
  // EXPO_OS must exist before expo-modules-core loads (jest-expo setup); preset merge appends user setupFiles last.
  setupFiles: ['<rootDir>/jest.env.cjs', ...(expoPreset.setupFiles || [])],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testMatch: ['**/?(*.)+(spec|test).tsx', '**/?(*.)+(spec|test).ts'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  transform: {
    ...expoPreset.transform,
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
  // В pnpm-директориях `.pnpm/.../node_modules/react-native/...` regex для исключений
  // может не сработать. Чтобы не блокировать трансформацию реакта-нейтив внутри node_modules
  // (например react-native/jest/setup.js), отключаем transformIgnorePatterns.
  transformIgnorePatterns: [],
  clearMocks: true,
  /** Integration suites (Favorites + contexts) occasionally exceed 5s under parallel workers. */
  testTimeout: 60_000,
  // Expo/React Native sometimes imports non-js assets; keep them from breaking tests.
  moduleNameMapper: {
    ...(expoPreset.moduleNameMapper || {}),
    '\\.(jpg|jpeg|png|gif|webp|svg)$': '<rootDir>/__mocks__/fileMock.js',
  },
};
