/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Smoke: колокированные фикстуры SC-M6 (экранная декомпозиция) монтируются под Restyle без падений.
 */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => React.createElement(View),
  };
});

import realEstateToolbarFixtures from '@/screens/RealEstateCategory/components/RealEstateSortFilterToolbar/RealEstateSortFilterToolbar.fixture';
import mapFooterFixtures from '@/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerScreenFooter/CategoryFiltersMapPickerScreenFooter.fixture';
import mapPillFixtures from '@/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerExploreOpenPill/CategoryFiltersMapPickerExploreOpenPill.fixture';
import mapPanelFixtures from '@/screens/CategoryFiltersMapPicker/components/CategoryFiltersMapPickerCoordinatePanel/CategoryFiltersMapPickerCoordinatePanel.fixture';
import chatRowFixtures from '@/screens/ChatDialog/components/ChatDialogMessageRow/ChatDialogMessageRow.fixture';
import chatComposerFixtures from '@/screens/ChatDialog/components/ChatDialogComposer/ChatDialogComposer.fixture';
import reviewsHeaderFixtures from '@/screens/Reviews/components/ReviewsListHeader/ReviewsListHeader.fixture';
import myAdsListFixtures from '@/screens/advertisement-screen/components/AdvertisementMyAdsPaginatedList/AdvertisementMyAdsPaginatedList.fixture';

import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

function renderScM6Fixture(ui: React.ReactElement) {
  return renderWithRestyle(
    <LinguiProvider>
      <NavigationContainer>{ui}</NavigationContainer>
    </LinguiProvider>
  );
}

describe('SC-M6 screen decomposition Cosmos fixtures', () => {
  it('exports non-empty fixture maps', () => {
    expect(Object.keys(realEstateToolbarFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(mapFooterFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(mapPillFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(mapPanelFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(chatRowFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(chatComposerFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(reviewsHeaderFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(myAdsListFixtures).length).toBeGreaterThan(0);
  });

  it.each([
    ['RealEstateSortFilterToolbar.Content', realEstateToolbarFixtures.Content],
    ['MapPickerFooter.Content', mapFooterFixtures.Content],
    ['MapPickerPill.Content', mapPillFixtures.Content],
    ['MapPickerPanel.Content', mapPanelFixtures.Content],
    ['ChatDialogMessageRow.MineWithHighlight', chatRowFixtures.MineWithHighlight],
    ['ChatDialogComposer.Empty', chatComposerFixtures.Empty],
    ['ReviewsListHeader.WithTabs', reviewsHeaderFixtures.WithTabs],
    ['AdvertisementMyAdsPaginatedList.WithItems', myAdsListFixtures.WithItems],
  ] as const)('renders %s under Restyle', (_label, Fixture) => {
    const Comp = Fixture as React.ComponentType;
    const { toJSON } = renderScM6Fixture(<Comp />);
    expect(toJSON()).toBeTruthy();
  });
});
