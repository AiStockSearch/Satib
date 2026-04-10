/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Smoke: HomeSubcategories integration fixture монтируется под Restyle без падений (wave SCX-W1).
 */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import homeSubcategoriesFixtures from '@/screens/HomeSubcategories/__fixtures__/Home.integration.fixture';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

jest.spyOn(console, 'error').mockImplementation(() => undefined);

function renderFixture(ui: React.ReactElement) {
  return renderWithRestyle(
    <LinguiProvider>
      <NavigationContainer>{ui}</NavigationContainer>
    </LinguiProvider>,
  );
}

type FixtureFn = React.ComponentType;

describe('SCX-W1 HomeSubcategories integration Cosmos fixtures', () => {
  it('exports non-empty fixture map', () => {
    expect(Object.keys(homeSubcategoriesFixtures).length).toBeGreaterThan(0);
  });

  it.each([
    ['MinimalView', homeSubcategoriesFixtures.MinimalView],
    ['FullscreenInitialLoading', homeSubcategoriesFixtures.FullscreenInitialLoading],
    ['GlobalEmptyState', homeSubcategoriesFixtures.GlobalEmptyState],
    ['MixedStates_SubcategoriesError_RecommendationsLoading', homeSubcategoriesFixtures.MixedStates_SubcategoriesError_RecommendationsLoading],
    ['SearchActive_NoResults_AllEmpty', homeSubcategoriesFixtures.SearchActive_NoResults_AllEmpty],
    ['LongTitles_LongSubtitles', homeSubcategoriesFixtures.LongTitles_LongSubtitles],
    ['ManyItems_StressGridAndLists', homeSubcategoriesFixtures.ManyItems_StressGridAndLists],
  ] as const)('renders %s under Restyle', (_label, Fixture) => {
    const Comp = Fixture as FixtureFn;
    const { toJSON } = renderFixture(<Comp />);
    expect(toJSON()).toBeTruthy();
  });
});

