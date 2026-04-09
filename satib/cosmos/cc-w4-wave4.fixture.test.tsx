/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Smoke: Cosmos фикстуры волны 4 (react-cosmos-coverage-max CC-W4) монтируются под Restyle без падений.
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

/** ModalWrapper тянет StatusBar → в Jest нет `clearImmediate`; для smoke достаточно оболочки без модалки. */
jest.mock('@/wrapper/Modal/wrapper.modal', () => {
  const React = require('react');
  return {
    ModalWrapper: ({ children, visible }: { children: React.ReactNode; visible: boolean }) =>
      visible ? React.createElement(React.Fragment, null, children) : null,
  };
});

import advertisementFilterBarFixtures from '@/screens/advertisement-screen/components/AdvertisementScreenFilterBar/AdvertisementScreenFilterBar.fixture';
import listingCharsFixtures from '@/components/Organisms/ListingDetailsContent/components/ListingDetailsCharacteristicsSection/ListingDetailsCharacteristicsSection.fixture';
import listingLocationFixtures from '@/components/Organisms/ListingDetailsContent/components/ListingDetailsLocationSection/ListingDetailsLocationSection.fixture';
import listingMainFixtures from '@/components/Organisms/ListingDetailsContent/components/ListingDetailsMainSection.fixture';
import mapPickerMarkerFixtures from '@/screens/CategoryFiltersMapPicker/components/MapPickerPickPointMarker/MapPickerPickPointMarker.fixture';
import mapPickerTopBarFixtures from '@/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerTopBar/CategoryFiltersMapPickerTopBar.fixture';
import chatListItemFixtures from '@/screens/Chats/components/__fixtures__/ChatListItem.fixture';
import chatMessagesListFixtures from '@/screens/ChatDialog/components/ChatDialogMessagesList/ChatDialogMessagesList.fixture';
import howToOrderSupportFixtures from '@/screens/HowToOrder/components/HowToOrderSupportCard.fixture';
import pushPromptFixtures from '@/screens/Home/components/PushNotificationPromptModal/__fixtures__/PushNotificationPromptModal.fixture';

function renderWave4Fixture(ui: React.ReactElement) {
  return renderWithRestyle(<LinguiProvider>{ui}</LinguiProvider>);
}

describe('CC-W4 wave 4 Cosmos fixtures', () => {
  it('exports non-empty fixture maps', () => {
    expect(Object.keys(mapPickerMarkerFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(howToOrderSupportFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(chatListItemFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(listingCharsFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(listingLocationFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(listingMainFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(mapPickerTopBarFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(advertisementFilterBarFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(chatMessagesListFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(pushPromptFixtures).length).toBeGreaterThan(0);
  });

  it.each([
    ['MapPickerPickPointMarker.Default', mapPickerMarkerFixtures.Default],
    ['HowToOrderSupportCard.Default', howToOrderSupportFixtures.Default],
    ['ChatListItem.WithLetterUnread', chatListItemFixtures.WithLetterUnread],
    ['ChatListItem.WithProductThumb', chatListItemFixtures.WithProductThumb],
    ['ListingDetailsCharacteristicsSection.Collapsed', listingCharsFixtures.Collapsed],
    ['ListingDetailsLocationSection.WithAddress', listingLocationFixtures.WithAddress],
    ['ListingDetailsMainSection.Default', listingMainFixtures.Default],
    ['CategoryFiltersMapPickerTopBar.WithDistrict', mapPickerTopBarFixtures.WithDistrict],
    ['AdvertisementScreenFilterBar.Default', advertisementFilterBarFixtures.Default],
    ['ChatDialogMessagesList.Default', chatMessagesListFixtures.Default],
    ['PushNotificationPromptModal.SingleInQueue', pushPromptFixtures.SingleInQueue],
  ] as const)('renders %s under Restyle', (_label, Fixture) => {
    const Comp = Fixture as React.ComponentType;
    const { toJSON } = renderWave4Fixture(<Comp />);
    expect(toJSON()).toBeTruthy();
  });
});
