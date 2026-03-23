/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import fixtures from './ReviewReplyModal.fixture';

jest.mock('@/wrapper/Modal/wrapper.modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

describe('ReviewReplyModal fixtures', () => {
  it('exports expected fixture scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(expect.arrayContaining(['Empty', 'WithText']));
  });

  it('renders WithText fixture', () => {
    const WithText = fixtures.WithText as React.ComponentType;
    const { getByText } = render(
      <LinguiProvider>
        <WithText />
      </LinguiProvider>,
    );
    expect(getByText('Ваш ответ')).toBeTruthy();
    expect(getByText('Отправить')).toBeTruthy();
  });
});
