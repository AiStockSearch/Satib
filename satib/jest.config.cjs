/* global module */
/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testMatch: ['**/?(*.)+(spec|test).tsx', '**/?(*.)+(spec|test).ts'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
  // В pnpm-директориях `.pnpm/.../node_modules/react-native/...` regex для исключений
  // может не сработать. Чтобы не блокировать трансформацию реакта-нейтив внутри node_modules
  // (например react-native/jest/setup.js), отключаем transformIgnorePatterns.
  transformIgnorePatterns: [],
  clearMocks: true,
  // Expo/React Native иногда импортирует не-JS ассеты; держим их от падения тестов.
  moduleNameMapper: {
    '\\.(jpg|jpeg|png|gif|webp|svg)$': '<rootDir>/__mocks__/fileMock.js',
  },
};

/* global module */
/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testMatch: ['**/?(*.)+(spec|test).tsx', '**/?(*.)+(spec|test).ts'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
  // В pnpm-директориях `.pnpm/.../node_modules/react-native/...` regex для исключений
  // может не сработать. Чтобы не блокировать трансформацию реакта-нейтив внутри node_modules
  // (например react-native/jest/setup.js), отключаем transformIgnorePatterns.
  transformIgnorePatterns: [],
  clearMocks: true,
  // Expo/React Native иногда импортирует не-JS ассеты; держим их от падения тестов.
  moduleNameMapper: {
    '\\.(jpg|jpeg|png|gif|webp|svg)$': '<rootDir>/__mocks__/fileMock.js',
  },
};

/* global module */
/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testMatch: ['**/?(*.)+(spec|test).tsx', '**/?(*.)+(spec|test).ts'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
  // В pnpm-директориях `.pnpm/.../node_modules/react-native/...` regex для исключений
  // может не сработать. Чтобы не блокировать трансформацию реакта-нейтив внутри node_modules
  // (например react-native/jest/setup.js), отключаем transformIgnorePatterns.
  transformIgnorePatterns: [],
  clearMocks: true,
  // Expo/React Native иногда импортирует не-JS ассеты; держим их от падения тестов.
  moduleNameMapper: {
    '\\.(jpg|jpeg|png|gif|webp|svg)$': '<rootDir>/__mocks__/fileMock.js',
  },
};

/* eslint-env node */
/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testMatch: ['**/?(*.)+(spec|test).tsx', '**/?(*.)+(spec|test).ts'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
  // В pnpm-директориях `.pnpm/.../node_modules/react-native/...` regex для исключений
  // может не сработать. Чтобы не блокировать трансформацию реакта-нейтив внутри node_modules
  // (например react-native/jest/setup.js), отключаем transformIgnorePatterns.
  transformIgnorePatterns: [],
  clearMocks: true,
  // Expo/React Native sometimes imports non-js assets; keep them from breaking tests.
  moduleNameMapper: {
    '\\.(jpg|jpeg|png|gif|webp|svg)$': '<rootDir>/__mocks__/fileMock.js',
  },
};
