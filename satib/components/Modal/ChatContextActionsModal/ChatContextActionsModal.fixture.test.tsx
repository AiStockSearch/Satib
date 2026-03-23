/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import fixtures from './ChatContextActionsModal.fixture';

jest.mock('@/wrapper/Modal/wrapper.modal', () => {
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

describe('ChatContextActionsModal fixtures', () => {
  it('exports expected fixture scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(
      expect.arrayContaining(['Default', 'AvatarFallbackWithoutImage', 'ListingWithoutImage']),
    );
  });

  it('renders Default fixture rows', () => {
    const Default = fixtures.Default as React.ComponentType;
    const { getByText } = render(
      <LinguiProvider>
        <Default />
      </LinguiProvider>,
    );
    expect(getByText('Перейти в профиль')).toBeTruthy();
    expect(getByText('Удалить чат')).toBeTruthy();
  });
});
