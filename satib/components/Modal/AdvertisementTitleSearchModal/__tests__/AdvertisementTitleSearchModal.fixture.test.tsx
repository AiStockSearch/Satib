/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { LinguiProvider } from '@/i18n/LinguiProvider';

import fixtures from '../AdvertisementTitleSearchModal.fixture';

jest.mock('@/wrapper/Modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    ModalWrapper: ({ visible, children }: { visible: boolean; children: React.ReactNode }) =>
      visible ? React.createElement(View, { testID: 'modal-wrapper-mock' }, children) : null,
  };
});

describe('AdvertisementTitleSearchModal fixtures', () => {
  it('exports expected fixture scenarios', () => {
    expect(Object.keys(fixtures)).toEqual(expect.arrayContaining(['Default']));
  });

  it('renders default fixture and allows submit tap', () => {
    const DefaultFixture = fixtures.Default as React.ComponentType;
    const { getByTestId } = render(
      <LinguiProvider>
        <DefaultFixture />
      </LinguiProvider>,
    );

    fireEvent.press(getByTestId('fixture-advertisement-title-search-modal-apply'));
    expect(getByTestId('fixture-advertisement-title-search-modal-input')).toBeTruthy();
  });
});
