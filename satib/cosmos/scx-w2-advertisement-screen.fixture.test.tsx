/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Smoke: Advertisement integration fixture монтируется под Restyle без падений (wave SCX-W2).
 */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import advertisementFixtures from '@/screens/advertisement-screen/__fixtures__/Advertisement.integration.fixture';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SymbolView: () => React.createElement(View) };
});

function renderFixture(ui: React.ReactElement) {
  return renderWithRestyle(
    <LinguiProvider>
      <NavigationContainer>{ui}</NavigationContainer>
    </LinguiProvider>,
  );
}

type FixtureFn = React.ComponentType;

describe('SCX-W2 Advertisement integration Cosmos fixtures', () => {
  it('exports non-empty fixture map', () => {
    expect(Object.keys(advertisementFixtures).length).toBeGreaterThan(0);
  });

  it.each([
    ['Default', advertisementFixtures.Default],
    ['EmptyList', advertisementFixtures.EmptyList],
    ['ListLoading', advertisementFixtures.ListLoading],
    ['ListError_WithRetry', advertisementFixtures.ListError_WithRetry],
    ['TitleSearchModalOpen_LongQuery', advertisementFixtures.TitleSearchModalOpen_LongQuery],
    ['LongHeaderTitleAndFilterDescription', advertisementFixtures.LongHeaderTitleAndFilterDescription],
    ['ManyItems_StressList', advertisementFixtures.ManyItems_StressList],
    ['ListingActionsModalOpen', advertisementFixtures.ListingActionsModalOpen],
    ['AdvertisementStatusesModalOpen', advertisementFixtures.AdvertisementStatusesModalOpen],
    ['DeactivateConfirmModalOpen', advertisementFixtures.DeactivateConfirmModalOpen],
  ] as const)('renders %s under Restyle', (_label, Fixture) => {
    const Comp = Fixture as FixtureFn;
    const { toJSON } = renderFixture(<Comp />);
    expect(toJSON()).toBeTruthy();
  });
});

