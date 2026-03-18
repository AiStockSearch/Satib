import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import react from 'eslint-plugin-react';
import reactNative from 'eslint-plugin-react-native';
import prettierPlugin from 'eslint-plugin-prettier';

export default [
  {
    ignores: [
      'node_modules/',
      '.expo/',
      'dist/',
      'build/',
      'coverage/',
      '*.config.js',
      'expo-env.d.ts',
      '.next/',
      'out/',
      '.turbo/',
      'pnpm-lock.yaml',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['screens/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector:
            "CallExpression[callee.object.name='StyleSheet'][callee.property.name='create'] Property[value.type='Literal'][value.raw=/^-?\\d/][key.type='Identifier'][key.name!='flex'][key.name!='opacity'][key.name!='zIndex'][key.name!='elevation'][key.name!='shadowOpacity'][key.name!='aspectRatio']",
          message:
            "Запрещены 'сырые' числа в StyleSheet.create для экранов. Оберни значение в s()/vs()/ms() из '@/utils/scale' (исключения: flex/opacity/zIndex/elevation/shadowOpacity/aspectRatio).",
        },
        {
          selector:
            "CallExpression[callee.object.name='StyleSheet'][callee.property.name='create'] Property[value.type='UnaryExpression'][value.operator='-'][value.argument.type='Literal'][key.type='Identifier'][key.name!='zIndex']",
          message:
            "Запрещены 'сырые' отрицательные числа в StyleSheet.create для экранов. Используй s(-x)/vs(-x)/ms(-x) из '@/utils/scale' (исключение: zIndex).",
        },
      ],
    },
  },
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    plugins: {
      react,
      'react-native': reactNative,
      '@typescript-eslint': tseslint.plugin,
      prettier: prettierPlugin,
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parser: tseslint.parser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      'prettier/prettier': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/explicit-function-return-types': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'react/no-unescaped-entities': 'off',
      'react-native/no-unused-styles': 'warn',
      'react-native/split-platform-components': 'warn',
      'react-native/no-inline-styles': 'warn',
      'react-native/no-color-literals': 'off',
    },
  },
];
