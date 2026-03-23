/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';
import fixtures from './CategoryFilters.fixture';

jest.mock('@/wrapper/Modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => React.createElement(View),
  };
});

jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  return {
    SafeAreaProvider: ({ children }: { children: React.ReactNode }) => children,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

jest.mock('@/wrapper/AppHeader', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    AppHeader: () => React.createElement(View, { testID: 'app-header-mock' }),
  };
});

jest.mock('@/components/Molecules/SmoothToggleSwitch', () => {
  const React = require('react');
  const { Pressable } = require('react-native');
  return {
    SmoothToggleSwitch: ({
      testID,
      value,
      onValueChange,
      disabled,
    }: {
      testID?: string;
      value: boolean;
      onValueChange: (next: boolean) => void;
      disabled?: boolean;
    }) =>
      React.createElement(Pressable, {
        testID,
        accessibilityRole: 'switch',
        accessibilityState: { checked: value, disabled: Boolean(disabled) },
        disabled: Boolean(disabled),
        onPress: () => {
          if (disabled) return;
          onValueChange(!value);
        },
      }),
  };
});

describe('CategoryFilters fixtures', () => {
  it('exports expected scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(expect.arrayContaining(['Default', 'WithPickedMap']));
  });

  it('renders default scenario', () => {
    const Scenario = fixtures.Default as React.ComponentType;
    const { getByTestId } = render(<Scenario />);
    expect(getByTestId('category-filters-screen')).toBeTruthy();
  });

  it('renders picked map scenario', () => {
    const Scenario = fixtures.WithPickedMap as React.ComponentType;
    const { getByTestId, getByText } = render(<Scenario />);
    expect(getByTestId('category-filters-screen')).toBeTruthy();
    expect(getByText('Ташкент, центр')).toBeTruthy();
  });
});
