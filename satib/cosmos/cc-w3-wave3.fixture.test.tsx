/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Smoke: Cosmos фикстуры волны 3 (react-cosmos-coverage-max CC-W3) монтируются под Restyle без падений.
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

import appImageBgFixtures from '@/components/Molecules/AppImage/AppImageBackground.fixture';
import carouselDotsFixtures from '@/components/Molecules/HomeSubcategoriesCarouselDots/HomeSubcategoriesCarouselDots.fixture';
import listingDescFixtures from '@/components/Organisms/ListingDetailsContent/components/ListingDetailsDescriptionSection/ListingDetailsDescriptionSection.fixture';
import chatSupportFixtures from '@/screens/Chats/components/__fixtures__/ChatSupportCard.fixture';
import favoriteCardFixtures from '@/screens/Favorites/components/FavoriteCard.fixture';
import savedSearchCardFixtures from '@/screens/Favorites/components/SavedSearchCard.fixture';
import howToOrderStepFixtures from '@/screens/HowToOrder/components/HowToOrderStepSection.fixture';
import notificationVisualFixtures from '@/screens/Notifications/components/NotificationFeedItem/NotificationFeedItemVisual.fixture';
import paymentCardFixtures from '@/screens/Payments/components/PaymentHistoryCard/PaymentHistoryCard.fixture';
import reviewsHubTabsFixtures from '@/screens/Reviews/components/ReviewsHubTabs.fixture';

function renderWave3Fixture(ui: React.ReactElement) {
  return renderWithRestyle(<LinguiProvider>{ui}</LinguiProvider>);
}

describe('CC-W3 wave 3 Cosmos fixtures', () => {
  it('exports non-empty fixture maps', () => {
    expect(Object.keys(appImageBgFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(carouselDotsFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(listingDescFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(chatSupportFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(favoriteCardFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(savedSearchCardFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(howToOrderStepFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(notificationVisualFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(paymentCardFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(reviewsHubTabsFixtures).length).toBeGreaterThan(0);
  });

  it.each([
    ['AppImageBackground.WithRemoteImage', appImageBgFixtures.WithRemoteImage],
    ['HomeSubcategoriesCarouselDots.ManyPages', carouselDotsFixtures.ManyPages],
    ['ListingDetailsDescriptionSection.ShortText', listingDescFixtures.ShortText],
    ['ChatSupportCard.Default', chatSupportFixtures.Default],
    ['ChatSupportCard.OnChatsListRow', chatSupportFixtures.OnChatsListRow],
    ['ChatSupportCard.LongCopy', chatSupportFixtures.LongCopy],
    ['ChatSupportCard.Narrow', chatSupportFixtures.Narrow],
    ['FavoriteCard.Liked', favoriteCardFixtures.Liked],
    ['SavedSearchCard.SuccessTone', savedSearchCardFixtures.SuccessTone],
    ['HowToOrderStepSection.TitleOnly', howToOrderStepFixtures.TitleOnly],
    ['NotificationFeedItemVisual.IconOnly', notificationVisualFixtures.IconOnly],
    ['PaymentHistoryCard.Default', paymentCardFixtures.Default],
    ['ReviewsHubTabs.IncomingActive', reviewsHubTabsFixtures.IncomingActive],
  ] as const)('renders %s under Restyle', (_label, Fixture) => {
    const Comp = Fixture as React.ComponentType;
    const { toJSON } = renderWave3Fixture(<Comp />);
    expect(toJSON()).toBeTruthy();
  });
});
