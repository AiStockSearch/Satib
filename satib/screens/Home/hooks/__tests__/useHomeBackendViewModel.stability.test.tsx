import { render } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { useHomeBackendViewModel } from '../useHomeBackendViewModel';

const vmCopy = {
  title: 'Главная',
  subtitle: 's',
  accordionTitle: 'a',
  featuredTitle: 'f',
  recommendationsTitle: 'r',
};
const adsCopy = {
  fallbackTitle: 'x',
  urgentBadge: 'u',
  highlightedBadge: 'h',
  negotiablePriceLabel: 'n',
  exchangePriceLabel: 'e',
  freePriceLabel: 'f',
};

jest.mock('@/hooks/useSatibRuntimeSettings', () => ({
  useSatibRuntimeSettings: () => ({ market: 'UZ', locale: 'ru', versionTree: '1' }),
}));

jest.mock('../../data/useHomeCategoriesData', () => {
  const stableCategories: import('../../Home.types').HomeCategory[] = [];
  return {
    useHomeCategoriesData: () => ({
      categories: stableCategories,
      categoriesTreeReady: true,
      status: { isLoading: false, isError: false, isEmpty: true },
      isLoadingAny: false,
      isFetchingAny: false,
      onRetry: jest.fn(),
    }),
  };
});

jest.mock('../../data/useHomeAdsData', () => {
  const stableItems: import('../../Home.types').HomeSectionItem[] = [];
  return {
    useHomeAdsData: () => ({
      featuredItems: stableItems,
      feedItems: stableItems,
      accordionItems: stableItems,
      recommendationsItems: stableItems,
      canLoadMoreRecommendations: false,
      onLoadMoreRecommendations: jest.fn(),
      status: {
        featured: { isLoading: false, isError: false, isEmpty: true },
        accordion: { isLoading: false, isError: false, isEmpty: true },
        recommendations: { isLoading: false, isError: false, isEmpty: true },
      },
      isLoadingAny: false,
      isFetchingAny: false,
      onRetry: jest.fn(),
    }),
  };
});

jest.mock('../../homeBlocksConfig', () => ({
  ...jest.requireActual('../../homeBlocksConfig'),
  getVisibleHomeBlockKinds: () => ['subcategories', 'recommendations'],
}));

describe('useHomeBackendViewModel vm stability', () => {
  it('reuses vm when wrapper copy object is new but vmCopy and adsCopy are unchanged', () => {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const snapshots: Array<{ vm: unknown }> = [];

    function Collector() {
      const copy = { vmCopy, adsCopy };
      const { vm } = useHomeBackendViewModel(copy);
      snapshots.push({ vm });
      return null;
    }

    const { rerender } = render(
      <QueryClientProvider client={client}>
        <Collector />
      </QueryClientProvider>
    );

    rerender(
      <QueryClientProvider client={client}>
        <Collector />
      </QueryClientProvider>
    );

    expect(snapshots[1].vm).toBe(snapshots[0].vm);
  });
});
