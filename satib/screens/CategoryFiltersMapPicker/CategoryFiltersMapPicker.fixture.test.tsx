/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import fixtures from './CategoryFiltersMapPicker.fixture';

jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  return {
    SafeAreaProvider: ({ children }: { children: React.ReactNode }) => children,
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

describe('CategoryFiltersMapPicker fixtures', () => {
  it('exports expected scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(expect.arrayContaining(['Yandex', 'WebView']));
  });

  it('renders yandex scenario', () => {
    const Scenario = fixtures.Yandex as React.ComponentType;
    const { getByTestId, getByText } = render(<Scenario />);
    expect(getByTestId('category-map-picker-screen')).toBeTruthy();
    expect(getByText('Выбор точки: Яндекс.Карты')).toBeTruthy();
  });

  it('applies preset by canvas press', () => {
    const Scenario = fixtures.WebView as React.ComponentType;
    const { getByTestId } = render(<Scenario />);
    fireEvent.press(getByTestId('category-map-picker-canvas'));
    expect(getByTestId('category-map-picker-lat').props.value).toBe('41.311081');
    expect(getByTestId('category-map-picker-lng').props.value).toBe('69.240562');
    expect(getByTestId('category-map-picker-address').props.value).toBe('Ташкент, центр');
  });
});
