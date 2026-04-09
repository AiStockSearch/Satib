import React from 'react';
import { act, render, waitFor } from '@testing-library/react-native';
import { notifyManager, QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { LinguiProvider } from '@/i18n/LinguiProvider';
import { i18n } from '@/i18n/i18nInstance';

let mockMarket: string = 'UZ';
jest.mock('@/core/react/contexts/MarketContext', () => ({
  useMarket: () => ({ market: mockMarket, setMarket: () => undefined }),
}));

jest.mock('@/api/categories', () => ({
  categoriesApi: {
    getCategoriesTree: jest.fn(),
    getCategoryById: jest.fn(),
  },
}));

jest.mock('@/api/ads', () => ({
  adsApi: {
    getRecommendedAds: jest.fn(),
    getAds: jest.fn(),
  },
}));

function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
}

describe('useHomeBackendViewModel (integration)', () => {
  beforeAll(() => {
    notifyManager.setNotifyFunction((fn) => {
      act(fn);
    });
  });

  afterAll(() => {
    notifyManager.setNotifyFunction((fn) => fn());
  });

  beforeEach(() => {
    jest.clearAllMocks();
    mockMarket = 'UZ';
  });

  it('loads data and builds stable vm (happy path)', async () => {
    act(() => {
      i18n.activate('ru');
    });
    const { categoriesApi } = require('@/api/categories');
    const { adsApi } = require('@/api/ads');

    (categoriesApi.getCategoriesTree as jest.Mock).mockResolvedValue({
      root: {
        id: 'root',
        children: [
          { id: 'cat-1', slug: 'transport', title: 'Транспорт' },
          { id: 'cat-2', slug: 'real-estate', title: 'Недвижимость' },
        ],
      },
    });
    (categoriesApi.getCategoryById as jest.Mock).mockImplementation(async ({ id }: { id: string }) => ({
      id,
      title: id === 'cat-1' ? 'Транспорт' : 'Недвижимость',
      children: [],
    }));

    (adsApi.getRecommendedAds as jest.Mock).mockResolvedValue({
      data: [{ id: 'ad-f-1', title: 'Featured 1', price: 10, currency: 'сум', photos: [] }],
    });
    (adsApi.getAds as jest.Mock).mockResolvedValue({
      data: [{ id: 'ad-1', title: 'Ad 1', price: 20, currency: 'сум', photos: [] }],
      nextCursor: undefined,
      hasMore: false,
    });

    const results: any[] = [];

    const { useHomeBackendViewModel } = require('../useHomeBackendViewModel');

    function Harness() {
      const res = useHomeBackendViewModel({
        vmCopy: {
          title: 'Главная',
          subtitle: 'Подборки по категориям и рекомендации',
          accordionTitle: 'Популярные предложения',
          featuredTitle: 'Для вас',
          recommendationsTitle: 'Рекомендации для вас',
        },
        adsCopy: {
          fallbackTitle: 'Объявление',
          urgentBadge: 'Срочно',
          highlightedBadge: 'Топ',
          negotiablePriceLabel: 'Договорная',
          exchangePriceLabel: 'Обмен',
          freePriceLabel: 'Бесплатно',
        },
      });
      React.useEffect(() => {
        results.push(res);
      }, [res]);
      return null;
    }

    const qc = createTestQueryClient();
    render(
      <QueryClientProvider client={qc}>
        <LinguiProvider>
          <Harness />
        </LinguiProvider>
      </QueryClientProvider>
    );

    await waitFor(() => {
      const last = results.at(-1);
      expect(last).toBeTruthy();
      expect(last.isInitialLoading).toBe(false);
      expect(last.vm.categories.length).toBeGreaterThan(0);
      expect(last.vm.featuredItems.length).toBeGreaterThan(0);
      expect(last.vm.recommendationsItems.length).toBeGreaterThan(0);
    });
  });

  it('does not fetch ads until categories tree has settled (M6 cold-start ordering)', async () => {
    act(() => {
      i18n.activate('ru');
    });
    const { categoriesApi } = require('@/api/categories');
    const { adsApi } = require('@/api/ads');

    let resolveTree: (value: unknown) => void;
    const treePromise = new Promise<unknown>((resolve) => {
      resolveTree = resolve;
    });
    (categoriesApi.getCategoriesTree as jest.Mock).mockReturnValue(treePromise);
    (adsApi.getRecommendedAds as jest.Mock).mockResolvedValue({
      data: [{ id: 'ad-f-1', title: 'Featured 1', price: 10, currency: 'сум', photos: [] }],
    });
    (adsApi.getAds as jest.Mock).mockResolvedValue({
      data: [{ id: 'ad-1', title: 'Ad 1', price: 20, currency: 'сум', photos: [] }],
      nextCursor: undefined,
      hasMore: false,
    });

    const { useHomeBackendViewModel } = require('../useHomeBackendViewModel');

    function Harness() {
      useHomeBackendViewModel({
        vmCopy: {
          title: 'Главная',
          subtitle: 'Подборки по категориям и рекомендации',
          accordionTitle: 'Популярные предложения',
          featuredTitle: 'Для вас',
          recommendationsTitle: 'Рекомендации для вас',
        },
        adsCopy: {
          fallbackTitle: 'Объявление',
          urgentBadge: 'Срочно',
          highlightedBadge: 'Топ',
          negotiablePriceLabel: 'Договорная',
          exchangePriceLabel: 'Обмен',
          freePriceLabel: 'Бесплатно',
        },
      });
      return null;
    }

    const qc = createTestQueryClient();
    render(
      <QueryClientProvider client={qc}>
        <LinguiProvider>
          <Harness />
        </LinguiProvider>
      </QueryClientProvider>
    );

    await waitFor(() => expect(categoriesApi.getCategoriesTree).toHaveBeenCalled());
    expect(adsApi.getRecommendedAds).not.toHaveBeenCalled();
    expect(adsApi.getAds).not.toHaveBeenCalled();

    await act(async () => {
      resolveTree!({ root: { id: 'root', children: [] } });
    });

    await waitFor(() => {
      expect(adsApi.getRecommendedAds).toHaveBeenCalled();
      expect(adsApi.getAds).toHaveBeenCalled();
    });
  });

  it('reacts to locale switch (query keys include locale)', async () => {
    const { categoriesApi } = require('@/api/categories');
    const { adsApi } = require('@/api/ads');

    (categoriesApi.getCategoriesTree as jest.Mock).mockResolvedValue({
      root: { id: 'root', children: [] },
    });
    (categoriesApi.getCategoryById as jest.Mock).mockResolvedValue({ id: 'cat', title: 'x', children: [] });
    (adsApi.getRecommendedAds as jest.Mock).mockResolvedValue({ data: [] });
    (adsApi.getAds as jest.Mock).mockResolvedValue({ data: [], nextCursor: undefined, hasMore: false });

    const { useHomeBackendViewModel } = require('../useHomeBackendViewModel');

    function Harness() {
      useHomeBackendViewModel({
        vmCopy: {
          title: 'Главная',
          subtitle: 'Подборки по категориям и рекомендации',
          accordionTitle: 'Популярные предложения',
          featuredTitle: 'Для вас',
          recommendationsTitle: 'Рекомендации для вас',
        },
        adsCopy: {
          fallbackTitle: 'Объявление',
          urgentBadge: 'Срочно',
          highlightedBadge: 'Топ',
          negotiablePriceLabel: 'Договорная',
          exchangePriceLabel: 'Обмен',
          freePriceLabel: 'Бесплатно',
        },
      });
      return null;
    }

    const qc = createTestQueryClient();

    act(() => {
      i18n.activate('ru');
    });
    const { rerender } = render(
      <QueryClientProvider client={qc}>
        <LinguiProvider>
          <Harness />
        </LinguiProvider>
      </QueryClientProvider>
    );

    await waitFor(() => expect(categoriesApi.getCategoriesTree).toHaveBeenCalled());
    const firstCall = (categoriesApi.getCategoriesTree as jest.Mock).mock.calls[0]?.[0];
    expect(firstCall.locale).toBe('ru');

    (categoriesApi.getCategoriesTree as jest.Mock).mockClear();

    act(() => {
      i18n.activate('en');
    });
    rerender(
      <QueryClientProvider client={qc}>
        <LinguiProvider>
          <Harness />
        </LinguiProvider>
      </QueryClientProvider>
    );

    await waitFor(() => expect(categoriesApi.getCategoriesTree).toHaveBeenCalled());
    const secondCall = (categoriesApi.getCategoriesTree as jest.Mock).mock.calls[0]?.[0];
    expect(secondCall.locale).toBe('en');
  });

  it('reacts to market switch (query params include market)', async () => {
    const { categoriesApi } = require('@/api/categories');
    const { adsApi } = require('@/api/ads');

    (categoriesApi.getCategoriesTree as jest.Mock).mockResolvedValue({
      root: { id: 'root', children: [] },
    });
    (categoriesApi.getCategoryById as jest.Mock).mockResolvedValue({ id: 'cat', title: 'x', children: [] });
    (adsApi.getRecommendedAds as jest.Mock).mockResolvedValue({ data: [] });
    (adsApi.getAds as jest.Mock).mockResolvedValue({ data: [], nextCursor: undefined, hasMore: false });

    const { useHomeBackendViewModel } = require('../useHomeBackendViewModel');

    function Harness() {
      useHomeBackendViewModel({
        vmCopy: {
          title: 'Главная',
          subtitle: 'Подборки по категориям и рекомендации',
          accordionTitle: 'Популярные предложения',
          featuredTitle: 'Для вас',
          recommendationsTitle: 'Рекомендации для вас',
        },
        adsCopy: {
          fallbackTitle: 'Объявление',
          urgentBadge: 'Срочно',
          highlightedBadge: 'Топ',
          negotiablePriceLabel: 'Договорная',
          exchangePriceLabel: 'Обмен',
          freePriceLabel: 'Бесплатно',
        },
      });
      return null;
    }

    const qc = createTestQueryClient();

    mockMarket = 'UZ';
    const { rerender } = render(
      <QueryClientProvider client={qc}>
        <LinguiProvider>
          <Harness />
        </LinguiProvider>
      </QueryClientProvider>
    );

    await waitFor(() => expect(categoriesApi.getCategoriesTree).toHaveBeenCalled());
    const firstCall = (categoriesApi.getCategoriesTree as jest.Mock).mock.calls[0]?.[0];
    expect(firstCall.market).toBe('uz');

    (categoriesApi.getCategoriesTree as jest.Mock).mockClear();

    mockMarket = 'KZ';
    rerender(
      <QueryClientProvider client={qc}>
        <LinguiProvider>
          <Harness />
        </LinguiProvider>
      </QueryClientProvider>
    );

    await waitFor(() => expect(categoriesApi.getCategoriesTree).toHaveBeenCalled());
    const secondCall = (categoriesApi.getCategoriesTree as jest.Mock).mock.calls[0]?.[0];
    expect(secondCall.market).toBe('kz');
  });
});

