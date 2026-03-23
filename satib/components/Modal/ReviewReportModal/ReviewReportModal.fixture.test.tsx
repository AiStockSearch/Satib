/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import fixtures from './ReviewReportModal.fixture';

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

describe('ReviewReportModal fixtures', () => {
  it('exports expected fixture scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(expect.arrayContaining(['Empty', 'WithSelectedReason']));
  });

  it('renders Empty fixture', () => {
    const Empty = fixtures.Empty as React.ComponentType;
    const { getByText } = render(
      <LinguiProvider>
        <Empty />
      </LinguiProvider>,
    );
    expect(getByText('Пожаловаться на отзыв')).toBeTruthy();
    expect(getByText('Отправить жалобу')).toBeTruthy();
  });
});
