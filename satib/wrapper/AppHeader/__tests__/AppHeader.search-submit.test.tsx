/// <reference types="jest" />

import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';
import { AppHeader } from '@/wrapper/AppHeader/AppHeader';
import { colors as colorsConstants } from '@/constants/Colors';
const mockInsets = { top: 44, bottom: 0, left: 0, right: 0 };

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: ({ children }: { children: React.ReactNode }) => children,
  useSafeAreaInsets: () => mockInsets,
}));

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

jest.mock('@/wrapper/AppHeader/parts/AppHeaderShell', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    AppHeaderShell: ({
      children,
      testID,
      paddingTop,
    }: {
      children: React.ReactNode;
      testID?: string;
      paddingTop?: number;
    }) => React.createElement(View, { testID, style: { paddingTop } }, children),
  };
});

function renderHeader(ui: React.ReactElement) {
  return render(
    <SafeAreaProvider>
      <NavigationContainer>
        <AppRestyleProvider forcedScheme='light'>
          <LinguiProvider>{ui}</LinguiProvider>
        </AppRestyleProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

describe('AppHeader search submit', () => {
  it('calls onSubmitSearchQuery with current value on submitEditing', () => {
    const onSubmitSearchQuery = jest.fn();

    renderHeader(
      <AppHeader
        mode='search'
        backgroundColor={colorsConstants.mainColor.background}
        actionGlyphTint={colorsConstants.mainColor.text} 
        title='Поиск'
        searchQuery='квартира'
        searchInputTestID='search-input'
        onSubmitSearchQuery={onSubmitSearchQuery}
      />
    );

    fireEvent(screen.getByTestId('search-input'), 'submitEditing', {
      nativeEvent: { text: 'квартира' },
    });

    expect(onSubmitSearchQuery).toHaveBeenCalledTimes(1);
    expect(onSubmitSearchQuery).toHaveBeenCalledWith('квартира');
  });
});
