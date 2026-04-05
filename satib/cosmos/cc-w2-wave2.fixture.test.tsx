/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Smoke: Cosmos фикстуры волны 2 (react-cosmos-coverage-max CC-W2) монтируются под Restyle без падений.
 */
import React from 'react';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => React.createElement(View),
  };
});

import modalStateFixtures from '@/components/Molecules/Modal/ModalState.fixture';
import homeRefreshOverlayFixtures from '@/components/Organisms/HomeRefreshOverlay/HomeRefreshOverlay.fixture';
import favoritesEmptyFixtures from '@/screens/Favorites/components/FavoritesEmptyState.fixture';
import favoritesTabsFixtures from '@/screens/Favorites/components/FavoritesTabs.fixture';
import favoritesHeaderFixtures from '@/screens/Favorites/components/FavoritesHeader.fixture';
import notificationToggleFixtures from '@/screens/Notifications/components/NotificationToggleItem/NotificationToggleItem.fixture';
import myAdsEmptyFixtures from '@/screens/advertisement-screen/components/AdvertisementMyAdsListEmptyState/AdvertisementMyAdsListEmptyState.fixture';
import adListSepFixtures from '@/screens/advertisement-screen/components/AdvertisementScreenListSeparator/AdvertisementScreenListSeparator.fixture';
import reviewsSummaryFixtures from '@/screens/Reviews/components/ReviewsSummaryCard.fixture';
import reviewItemCardFixtures from '@/screens/Reviews/components/ReviewItemCard.fixture';

function renderWave2Fixture(ui: React.ReactElement) {
  return renderWithRestyle(<LinguiProvider>{ui}</LinguiProvider>);
}

describe('CC-W2 wave 2 Cosmos fixtures', () => {
  it('exports non-empty fixture maps', () => {
    expect(Object.keys(modalStateFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(homeRefreshOverlayFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(favoritesEmptyFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(favoritesTabsFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(favoritesHeaderFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(notificationToggleFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(myAdsEmptyFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(adListSepFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(reviewsSummaryFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(reviewItemCardFixtures).length).toBeGreaterThan(0);
  });

  it.each([
    ['ModalState.Loading', modalStateFixtures.Loading],
    ['HomeRefreshOverlay.Default', homeRefreshOverlayFixtures.Default],
    ['FavoritesEmptyState.Default', favoritesEmptyFixtures.Default],
    ['FavoritesTabs.FavoritesActive', favoritesTabsFixtures.FavoritesActive],
    ['FavoritesHeader.Default', favoritesHeaderFixtures.Default],
    ['NotificationToggleItem.On', notificationToggleFixtures.On],
    ['AdvertisementMyAdsListEmptyState.Empty', myAdsEmptyFixtures.Empty],
    ['AdvertisementScreenListSeparator.Default', adListSepFixtures.Default],
    ['ReviewsSummaryCard.Default', reviewsSummaryFixtures.Default],
    ['ReviewItemCard.WithoutReply', reviewItemCardFixtures.WithoutReply],
  ] as const)('renders %s under Restyle', (_label, Fixture) => {
    const Comp = Fixture as React.ComponentType;
    const { toJSON } = renderWave2Fixture(<Comp />);
    expect(toJSON()).toBeTruthy();
  });
});
