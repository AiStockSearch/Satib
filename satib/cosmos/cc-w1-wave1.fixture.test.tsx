/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Smoke: Cosmos фикстуры волны 1 (react-cosmos-coverage-max CC-W1) монтируются под Restyle без падений.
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

import chatListMetaFixtures from '@/components/Molecules/ChatListRowMetaRight/ChatListRowMetaRight.fixture';
import modalButtonRowFixtures from '@/components/Molecules/Modal/ModalButtonRow.fixture';
import modalOptionRowFixtures from '@/components/Molecules/Modal/ModalOptionRow.fixture';
import modalAppHeaderFixtures from '@/components/Molecules/Modal/ModalAppHeader.fixture';
import homeBlockLoadingFixtures from '@/components/Organisms/HomeBlockLoadingState/HomeBlockLoadingState.fixture';
import homeInitialLoadingFixtures from '@/components/Organisms/HomeInitialLoadingState/HomeInitialLoadingState.fixture';
import homeGlobalEmptyFixtures from '@/components/Organisms/HomeGlobalEmptyState/HomeGlobalEmptyState.fixture';
import marketingMapCaptionFixtures from '@/components/Organisms/Marketing/MarketingMapBlock/MarketingMapCaption.fixture';
import marketingMapPinFixtures from '@/components/Organisms/Marketing/MarketingMapBlock/MarketingMapPin.fixture';
import infoNoteFixtures from '@/screens/HowToOrder/components/InfoNote.fixture';

function renderWave1Fixture(ui: React.ReactElement) {
  return renderWithRestyle(<LinguiProvider>{ui}</LinguiProvider>);
}

describe('CC-W1 wave 1 Cosmos fixtures', () => {
  it('exports non-empty fixture maps', () => {
    expect(Object.keys(chatListMetaFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(modalButtonRowFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(modalOptionRowFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(modalAppHeaderFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(homeBlockLoadingFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(homeInitialLoadingFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(homeGlobalEmptyFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(infoNoteFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(marketingMapCaptionFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(marketingMapPinFixtures).length).toBeGreaterThan(0);
  });

  it.each([
    ['ChatListRowMetaRight.UnreadAndPinned', chatListMetaFixtures.UnreadAndPinned],
    ['ModalButtonRow.PrimarySecondary', modalButtonRowFixtures.PrimarySecondary],
    ['ModalOptionRow.Default', modalOptionRowFixtures.Default],
    ['ModalAppHeader.TitleOnly', modalAppHeaderFixtures.TitleOnly],
    ['HomeBlockLoadingState.Default', homeBlockLoadingFixtures.Default],
    ['HomeInitialLoadingState.Default', homeInitialLoadingFixtures.Default],
    ['HomeGlobalEmptyState.Default', homeGlobalEmptyFixtures.Default],
    ['InfoNote.Default', infoNoteFixtures.Default],
    ['MarketingMapCaption.Short', marketingMapCaptionFixtures.Short],
    ['MarketingMapPin.MapCenter', marketingMapPinFixtures.MapCenter],
  ] as const)('renders %s under Restyle', (_label, Fixture) => {
    const Comp = Fixture as React.ComponentType;
    const { toJSON } = renderWave1Fixture(<Comp />);
    expect(toJSON()).toBeTruthy();
  });
});
