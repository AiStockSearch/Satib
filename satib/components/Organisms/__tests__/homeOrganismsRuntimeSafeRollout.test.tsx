import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { AppRestyleProvider } from '@/theme';
import { HomeAccordionParallaxCarousel } from '@/components/Organisms/HomeAccordionParallaxCarousel';
import { HomeFeaturedHorizontal } from '@/components/Organisms/HomeFeaturedHorizontal';
import { HomeOffersGrid } from '@/components/Organisms/HomeOffersGrid';
import { HomeRecommendationsGrid } from '@/components/Organisms/HomeRecommendationsGrid';
import { HomeSubcategoriesHorizontalGridCarouselView } from '@/components/Organisms/HomeSubcategoriesHorizontalGridCarousel';
import { FavoritesContent } from '@/screens/Favorites/components/FavoritesContent';
import { withRuntimeSafeBlock } from '@/core/runtime';

const safeAreaInitialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <AppRestyleProvider forcedScheme='light'>
      <LinguiProvider>
        <SafeAreaProvider initialMetrics={safeAreaInitialMetrics}>{ui}</SafeAreaProvider>
      </LinguiProvider>
    </AppRestyleProvider>
  );
}

describe('home organisms runtime-safe rollout', () => {
  it('renders guarded organisms without crashing root', () => {
    renderWithProviders(<HomeOffersGrid title='Offers' items={[]} onPressItem={() => undefined} />);
    renderWithProviders(
      <HomeRecommendationsGrid title='Recommendations' items={[]} onPressItem={() => undefined} />
    );
    renderWithProviders(<HomeFeaturedHorizontal items={[]} onPressItem={() => undefined} />);
    renderWithProviders(<HomeAccordionParallaxCarousel items={[]} onPressItem={() => undefined} />);
    renderWithProviders(
      <HomeSubcategoriesHorizontalGridCarouselView
        pages={[]}
        pageWidth={320}
        activePage={0}
        onPressCategory={() => undefined}
        onMomentumScrollEnd={() => undefined}
      />
    );

    renderWithProviders(
      <FavoritesContent
        vm={{
          headerTitle: 'Избранное',
          tabs: [
            { key: 'favorites', label: 'Избранное', count: 0 },
            { key: 'savedSearches', label: 'Сохраненные', count: 0 },
          ],
          activeTab: 'favorites',
          favoriteItems: [],
          savedSearchItems: [],
          clearFiltersLabel: 'Очистить',
          emptyFavoritesTitle: 'Пусто',
          emptyFavoritesSubtitle: 'Нет',
          emptySavedSearchesTitle: 'Пусто',
          emptySavedSearchesSubtitle: 'Нет',
        }}
        onSelectTab={() => undefined}
        onToggleLike={() => undefined}
        onPressFavoriteItem={() => undefined}
        onRemoveSavedSearch={() => undefined}
        onClearSavedSearches={() => undefined}
        onPressSavedSearch={() => undefined}
      />
    );
  });

  it('shows fallback on runtime crash for guarded block', () => {
    const Crash = () => {
      throw new Error('rollout crash');
    };
    const GuardedCrash = withRuntimeSafeBlock(Crash, { blockName: 'RolloutCrashBlock' });
    renderWithProviders(<GuardedCrash />);
    expect(screen.getByTestId('runtime-safe-block-fallback-RolloutCrashBlock')).toBeTruthy();
  });
});
