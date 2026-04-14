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
    searchAds: jest.fn(),
  },
}));

jest.mock('../../homeBlocksConfig', () => {
  const actual = jest.requireActual('../../homeBlocksConfig') as typeof import('../../homeBlocksConfig');
  return {
    ...actual,
    getVisibleHomeSubcategoriesBlockKinds: jest.fn(() => ['subcategories', 'featured', 'accordion', 'recommendations']),
  };
});

function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
}

const PARENT_ID = 'parent-cat-1';

describe('useHomeBackendViewModel (integration, HomeSubcategories)', () => {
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
    const { getVisibleHomeSubcategoriesBlockKinds } = require('../../homeBlocksConfig') as {
      getVisibleHomeSubcategoriesBlockKinds: jest.Mock;
    };
    getVisibleHomeSubcategoriesBlockKinds.mockReturnValue(['subcategories', 'featured', 'accordion', 'recommendations']);
  });

  it('loads children via getCategoryById and builds stable vm (happy path)', async () => {
    act(() => {
      i18n.activate('ru');
    });
    const { categoriesApi } = require('@/api/categories');
    const { adsApi } = require('@/api/ads');

    (categoriesApi.getCategoryById as jest.Mock).mockResolvedValue({
      id: PARENT_ID,
      title: 'Транспорт',
      children: [
        { id: 'cat-1', slug: 'a', title: 'Легковые' },
        { id: 'cat-2', slug: 'b', title: 'Грузовые' },
      ],
    });
    (adsApi.getAds as jest.Mock).mockResolvedValue({
      data: [{ id: 'ad-1', title: 'Ad 1', price: 20, currency: 'сум', photos: [] }],
      nextCursor: undefined,
      hasMore: false,
    });
    (adsApi.searchAds as jest.Mock).mockResolvedValue({
      data: [{ id: 'ad-1', title: 'Ad 1', price: 20, currency: 'сум', photos: [] }],
      nextCursor: undefined,
      hasMore: false,
    });

    const results: unknown[] = [];

    const { useHomeBackendViewModel } = require('../useHomeBackendViewModel');

    function Harness() {
      const res = useHomeBackendViewModel({
        parentCategoryId: PARENT_ID,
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
      const last = results.at(-1) as { isInitialLoading: boolean; vm: { categories: unknown[]; featuredItems: unknown[]; recommendationsItems: unknown[] } };
      expect(last).toBeTruthy();
      expect(last.isInitialLoading).toBe(false);
      expect(last.vm.categories.length).toBeGreaterThan(0);
      expect(last.vm.featuredItems.length).toBeGreaterThan(0);
      expect(last.vm.recommendationsItems.length).toBeGreaterThan(0);
    });

    expect(categoriesApi.getCategoriesTree).not.toHaveBeenCalled();
  });

  it('does not fetch ads until parent category has settled', async () => {
    act(() => {
      i18n.activate('ru');
    });
    const { categoriesApi } = require('@/api/categories');
    const { adsApi } = require('@/api/ads');

    let resolveParent: (value: unknown) => void;
    const parentPromise = new Promise<unknown>((resolve) => {
      resolveParent = resolve;
    });
    (categoriesApi.getCategoryById as jest.Mock).mockReturnValue(parentPromise);
    (adsApi.getAds as jest.Mock).mockResolvedValue({
      data: [{ id: 'ad-1', title: 'Ad 1', price: 20, currency: 'сум', photos: [] }],
      nextCursor: undefined,
      hasMore: false,
    });
    (adsApi.searchAds as jest.Mock).mockResolvedValue({
      data: [{ id: 'ad-1', title: 'Ad 1', price: 20, currency: 'сум', photos: [] }],
      nextCursor: undefined,
      hasMore: false,
    });

    const { useHomeBackendViewModel } = require('../useHomeBackendViewModel');

    function Harness() {
      useHomeBackendViewModel({
        parentCategoryId: PARENT_ID,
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

    await waitFor(() => expect(categoriesApi.getCategoryById).toHaveBeenCalled());
    expect(adsApi.searchAds).not.toHaveBeenCalled();

    await act(async () => {
      resolveParent!({
        id: PARENT_ID,
        title: 'P',
        children: [],
      });
    });

    await waitFor(() => {
      expect(adsApi.searchAds).toHaveBeenCalled();
    });
  });

  it('reacts to locale switch (query keys include locale)', async () => {
    const { categoriesApi } = require('@/api/categories');
    const { adsApi } = require('@/api/ads');

    (categoriesApi.getCategoryById as jest.Mock).mockResolvedValue({
      id: PARENT_ID,
      title: 'x',
      children: [],
    });
    (adsApi.getAds as jest.Mock).mockResolvedValue({ data: [], nextCursor: undefined, hasMore: false });
    (adsApi.searchAds as jest.Mock).mockResolvedValue({ data: [], nextCursor: undefined, hasMore: false });

    const { useHomeBackendViewModel } = require('../useHomeBackendViewModel');

    function Harness() {
      useHomeBackendViewModel({
        parentCategoryId: PARENT_ID,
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

    await waitFor(() => expect(categoriesApi.getCategoryById).toHaveBeenCalled());
    const firstCall = (categoriesApi.getCategoryById as jest.Mock).mock.calls[0]?.[0];
    expect(firstCall.locale).toBe('ru');

    (categoriesApi.getCategoryById as jest.Mock).mockClear();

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

    await waitFor(() => expect(categoriesApi.getCategoryById).toHaveBeenCalled());
    const secondCall = (categoriesApi.getCategoryById as jest.Mock).mock.calls[0]?.[0];
    expect(secondCall.locale).toBe('en');
  });

  it('reacts to market switch (query params include market)', async () => {
    const { categoriesApi } = require('@/api/categories');
    const { adsApi } = require('@/api/ads');

    (categoriesApi.getCategoryById as jest.Mock).mockResolvedValue({
      id: PARENT_ID,
      title: 'x',
      children: [],
    });
    (adsApi.getAds as jest.Mock).mockResolvedValue({ data: [], nextCursor: undefined, hasMore: false });
    (adsApi.searchAds as jest.Mock).mockResolvedValue({ data: [], nextCursor: undefined, hasMore: false });

    const { useHomeBackendViewModel } = require('../useHomeBackendViewModel');

    function Harness() {
      useHomeBackendViewModel({
        parentCategoryId: PARENT_ID,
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

    await waitFor(() => expect(categoriesApi.getCategoryById).toHaveBeenCalled());
    const firstCall = (categoriesApi.getCategoryById as jest.Mock).mock.calls[0]?.[0];
    expect(firstCall.market).toBe('uz');

    (categoriesApi.getCategoryById as jest.Mock).mockClear();

    mockMarket = 'KZ';
    rerender(
      <QueryClientProvider client={qc}>
        <LinguiProvider>
          <Harness />
        </LinguiProvider>
      </QueryClientProvider>
    );

    await waitFor(() => expect(categoriesApi.getCategoryById).toHaveBeenCalled());
    const secondCall = (categoriesApi.getCategoryById as jest.Mock).mock.calls[0]?.[0];
    expect(secondCall.market).toBe('kz');
  });

  it('returns hidden block statuses and empty arrays for hidden sections', async () => {
    act(() => {
      i18n.activate('ru');
    });
    const { categoriesApi } = require('@/api/categories');
    const { adsApi } = require('@/api/ads');
    const { getVisibleHomeSubcategoriesBlockKinds } = require('../../homeBlocksConfig') as {
      getVisibleHomeSubcategoriesBlockKinds: jest.Mock;
    };
    getVisibleHomeSubcategoriesBlockKinds.mockReturnValue(['subcategories']);

    (categoriesApi.getCategoryById as jest.Mock).mockResolvedValue({
      id: PARENT_ID,
      title: 'Транспорт',
      children: [{ id: 'cat-1', slug: 'a', title: 'Легковые' }],
    });
    (adsApi.getAds as jest.Mock).mockResolvedValue({
      data: [{ id: 'ad-1', title: 'Ad 1', price: 20, currency: 'сум', photos: [] }],
      nextCursor: undefined,
      hasMore: false,
    });
    (adsApi.searchAds as jest.Mock).mockResolvedValue({
      data: [{ id: 'ad-1', title: 'Ad 1', price: 20, currency: 'сум', photos: [] }],
      nextCursor: undefined,
      hasMore: false,
    });

    const results: unknown[] = [];
    const { useHomeBackendViewModel } = require('../useHomeBackendViewModel');

    function Harness() {
      const res = useHomeBackendViewModel({
        parentCategoryId: PARENT_ID,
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
      const last = results.at(-1) as {
        isInitialLoading: boolean;
        vm: { featuredItems: unknown[]; accordionItems: unknown[]; recommendationsItems: unknown[] };
        status: {
          featured: { isLoading: boolean; isError: boolean; isEmpty: boolean };
          accordion: { isLoading: boolean; isError: boolean; isEmpty: boolean };
          recommendations: { isLoading: boolean; isError: boolean; isEmpty: boolean };
        };
      };
      expect(last).toBeTruthy();
      expect(last.isInitialLoading).toBe(false);
      expect(last.vm.featuredItems).toEqual([]);
      expect(last.vm.accordionItems).toEqual([]);
      expect(last.vm.recommendationsItems).toEqual([]);
      expect(last.status.featured).toEqual({ isLoading: false, isError: false, isEmpty: true });
      expect(last.status.accordion).toEqual({ isLoading: false, isError: false, isEmpty: true });
      expect(last.status.recommendations).toEqual({ isLoading: false, isError: false, isEmpty: true });
    });
  });

  it('hides subcategories data and status when subcategories block is disabled', async () => {
    act(() => {
      i18n.activate('ru');
    });
    const { categoriesApi } = require('@/api/categories');
    const { adsApi } = require('@/api/ads');
    const { getVisibleHomeSubcategoriesBlockKinds } = require('../../homeBlocksConfig') as {
      getVisibleHomeSubcategoriesBlockKinds: jest.Mock;
    };
    getVisibleHomeSubcategoriesBlockKinds.mockReturnValue(['featured', 'accordion', 'recommendations']);

    (categoriesApi.getCategoryById as jest.Mock).mockResolvedValue({
      id: PARENT_ID,
      title: 'Транспорт',
      children: [{ id: 'cat-1', slug: 'a', title: 'Легковые' }],
    });
    (adsApi.getAds as jest.Mock).mockResolvedValue({
      data: [{ id: 'ad-1', title: 'Ad 1', price: 20, currency: 'сум', photos: [] }],
      nextCursor: undefined,
      hasMore: false,
    });
    (adsApi.searchAds as jest.Mock).mockResolvedValue({
      data: [{ id: 'ad-1', title: 'Ad 1', price: 20, currency: 'сум', photos: [] }],
      nextCursor: undefined,
      hasMore: false,
    });

    const results: unknown[] = [];
    const { useHomeBackendViewModel } = require('../useHomeBackendViewModel');

    function Harness() {
      const res = useHomeBackendViewModel({
        parentCategoryId: PARENT_ID,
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
      const last = results.at(-1) as {
        vm: { categories: unknown[] };
        status: { subcategories: { isLoading: boolean; isError: boolean; isEmpty: boolean } };
      };
      expect(last).toBeTruthy();
      expect(last.vm.categories).toEqual([]);
      expect(last.status.subcategories).toEqual({ isLoading: false, isError: false, isEmpty: true });
    });
  });

  it('preserves visible block behavior when visibility flags include those sections', async () => {
    act(() => {
      i18n.activate('ru');
    });
    const { categoriesApi } = require('@/api/categories');
    const { adsApi } = require('@/api/ads');
    const { getVisibleHomeSubcategoriesBlockKinds } = require('../../homeBlocksConfig') as {
      getVisibleHomeSubcategoriesBlockKinds: jest.Mock;
    };
    getVisibleHomeSubcategoriesBlockKinds.mockReturnValue(['subcategories', 'featured', 'accordion', 'recommendations']);

    (categoriesApi.getCategoryById as jest.Mock).mockResolvedValue({
      id: PARENT_ID,
      title: 'Транспорт',
      children: [{ id: 'cat-1', slug: 'a', title: 'Легковые' }],
    });
    (adsApi.getAds as jest.Mock).mockResolvedValue({
      data: [{ id: 'ad-1', title: 'Ad 1', price: 20, currency: 'сум', photos: [] }],
      nextCursor: undefined,
      hasMore: false,
    });
    (adsApi.searchAds as jest.Mock).mockResolvedValue({
      data: [{ id: 'ad-1', title: 'Ad 1', price: 20, currency: 'сум', photos: [] }],
      nextCursor: undefined,
      hasMore: false,
    });

    const results: unknown[] = [];
    const { useHomeBackendViewModel } = require('../useHomeBackendViewModel');

    function Harness() {
      const res = useHomeBackendViewModel({
        parentCategoryId: PARENT_ID,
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
      const last = results.at(-1) as {
        isInitialLoading: boolean;
        vm: { featuredItems: unknown[]; accordionItems: unknown[]; recommendationsItems: unknown[] };
        status: {
          featured: { isLoading: boolean; isError: boolean; isEmpty: boolean };
          accordion: { isLoading: boolean; isError: boolean; isEmpty: boolean };
          recommendations: { isLoading: boolean; isError: boolean; isEmpty: boolean };
        };
      };
      expect(last).toBeTruthy();
      expect(last.isInitialLoading).toBe(false);
      expect(last.vm.featuredItems.length).toBeGreaterThan(0);
      expect(last.vm.accordionItems.length).toBeGreaterThan(0);
      expect(last.vm.recommendationsItems.length).toBeGreaterThan(0);
      expect(last.status.featured.isLoading).toBe(false);
      expect(last.status.accordion.isLoading).toBe(false);
      expect(last.status.recommendations.isLoading).toBe(false);
    });
  });
});
