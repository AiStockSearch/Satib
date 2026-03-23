/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import fixtures from './ChatCategoriesModal.fixture';

jest.mock('@/wrapper/Modal/wrapper.modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

describe('ChatCategoriesModal fixtures', () => {
  it('exports expected fixture scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(expect.arrayContaining(['Default', 'ShortList', 'EmptyList']));
  });

  it('renders Default fixture rows', () => {
    const Default = fixtures.Default as React.ComponentType;
    const { getByText } = render(
      <LinguiProvider>
        <Default />
      </LinguiProvider>,
    );
    expect(getByText('Все сообщения')).toBeTruthy();
    expect(getByText('Непрочитанные')).toBeTruthy();
  });
});
