import { useLingui } from '@lingui/react';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import type { ImageSourcePropType } from 'react-native';

import { adsApi } from '@/api/ads';
import type { AdListItemDto } from '@/api/ads';
import { categoriesApi } from '@/api/categories';

import { formatPriceAmount } from '@/utils/formatPrice';

import type { HomeCategory, HomeSectionItem, HomeViewModel } from '../Home.types';

const imgAccordionInteriorCloset = require('@/assets/images/home-mock/accordion-01-interior-closet.png');
const imgAccordionPhone = require('@/assets/images/home-mock/accordion-02-phone.png');
const imgAccordionKitchen = require('@/assets/images/home-mock/accordion-03-kitchen.png');
const imgAccordionLifestyle = require('@/assets/images/home-mock/accordion-04-lifestyle.png');
const imgAccordionDeskTech = require('@/assets/images/home-mock/accordion-05-desk-tech.png');

const HOME_MARKET = 'UZ';
/** Запрос ленты на главной (страница infinite query). */
const HOME_ADS_LIMIT = 32;
/** Сколько плиток категорий в карусели (после дерева). */
const HOME_CATEGORY_LIMIT = 56;
/** Блок «Для вас» из /ads/recommended. */
const HOME_FEATURED_LIMIT = 16;
/** Аккордеон «Популярные предложения» — минимум видимых карточек; верхняя граница растёт с подгрузкой ленты. */
const HOME_ACCORDION_LIMIT = 40;

type CategoryTreeNode = {
  id: string;
  slug?: string | null;
  title?: string | null;
  children?: CategoryTreeNode[];
};

function safeText(value: string | null | undefined): string {
  return (value ?? '').trim();
}

function resolveAdImage(ad: AdListItemDto): ImageSourcePropType | undefined {
  const photoUrl = Array.isArray(ad.photos) ? ad.photos[0]?.url : undefined;
  const remoteUrl = photoUrl ?? ad.previewUrl ?? undefined;
  return remoteUrl ? { uri: remoteUrl } : undefined;
}

function resolveAdSubtitle(ad: AdListItemDto): string {
  return (
    safeText(ad.addressRaw) ||
    safeText(ad.address) ||
    safeText(ad.city_name) ||
    safeText(ad.region_name) ||
    safeText(ad.region) ||
    ''
  );
}

function mapAdToHomeItem(ad: AdListItemDto, idx: number, opts?: { listRowKey?: string }): HomeSectionItem {
  const urgency = ad as AdListItemDto & { isUrgent?: boolean; isHighlighted?: boolean };
  const item: HomeSectionItem = {
    id: String(ad.id ?? `home-ad-${idx}`),
    title: ad.title?.trim() || 'Объявление',
    subtitle: resolveAdSubtitle(ad),
    priceText: formatPriceAmount(ad.price),
    currencyCode: ad.currency ?? 'сум',
    image: resolveAdImage(ad),
    badge: urgency.isUrgent ? 'Срочно' : urgency.isHighlighted ? 'Топ' : undefined,
  };
  if (opts?.listRowKey) {
    item.listRowKey = opts.listRowKey;
  }
  return item;
}

function pickCategoryTileColor(index: number): string {
  const colors = ['#EEFAE1', '#EFF4FF', '#F4F4FE', '#ECFAF2', '#FFF4E6', '#F0F8FF'];
  return colors[index % colors.length];
}

function pickCategoryImage(slug: string | null | undefined): ImageSourcePropType {
  const normalized = (slug ?? '').toLowerCase();
  if (normalized.includes('real') || normalized.includes('estate') || normalized.includes('nedv')) {
    return imgAccordionInteriorCloset;
  }
  if (normalized.includes('auto') || normalized.includes('transport') || normalized.includes('car')) {
    return imgAccordionPhone;
  }
  if (normalized.includes('build') || normalized.includes('construction')) {
    return imgAccordionKitchen;
  }
  if (normalized.includes('recom')) {
    return imgAccordionDeskTech;
  }
  return imgAccordionLifestyle;
}

function flattenTopLevelCategories(root: CategoryTreeNode): CategoryTreeNode[] {
  if (Array.isArray(root.children) && root.children.length > 0) {
    return root.children;
  }
  return [];
}

function resolveCategoryLabel(category: CategoryTreeNode, fallbackIndex: number, backendTitle?: string | null): string {
  const resolved =
    safeText(backendTitle) ||
    safeText(category.title) ||
    safeText(category.slug);
  return resolved || `Категория ${fallbackIndex + 1}`;
}

type HomeBlockStatus = {
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
};

export type HomeBackendViewModelResult = {
  vm: HomeViewModel;
  isInitialLoading: boolean;
  isFetching: boolean;
  isAllEmpty: boolean;
  canLoadMoreRecommendations: boolean;
  onLoadMoreRecommendations: () => void;
  onRetryAll: () => void;
  status: {
    subcategories: HomeBlockStatus;
    featured: HomeBlockStatus;
    accordion: HomeBlockStatus;
    recommendations: HomeBlockStatus;
  };
};

export function useHomeBackendViewModel(): HomeBackendViewModelResult {
  const { i18n } = useLingui();
  const locale = i18n.locale || 'ru';

  const categoriesTreeQuery = useQuery({
    queryKey: ['home', 'categories-tree', locale],
    queryFn: () => categoriesApi.getCategoriesTree({ market: HOME_MARKET, locale }),
    retry: 1,
    staleTime: 2 * 60 * 60 * 1000,
    gcTime: 0 * 60 * 60 * 1000,
  });

  const featuredQuery = useQuery({
    queryKey: ['home', 'featured', locale],
    queryFn: () => adsApi.getRecommendedAds(),
    retry: 1,
    staleTime: 60_000,
    gcTime: 30 * 60_000,
  });

  const adsFeedQuery = useInfiniteQuery({
    queryKey: ['home', 'ads-feed', locale],
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) => adsApi.getAds({ limit: HOME_ADS_LIMIT, cursor: pageParam }),
    getNextPageParam: (lastPage) => {
      if (lastPage.hasMore === false) return undefined;
      return lastPage.nextCursor ?? undefined;
    },
    retry: 1,
    staleTime: 60_000,
    gcTime: 30 * 60_000,
  });

  const topCategories = useMemo(() => {
    if (!categoriesTreeQuery.data?.root) return [];
    return flattenTopLevelCategories(categoriesTreeQuery.data.root as CategoryTreeNode).slice(0, HOME_CATEGORY_LIMIT);
  }, [categoriesTreeQuery.data?.root]);

  const categoriesDetailsQuery = useQuery({
    queryKey: ['home', 'categories-details', locale, topCategories.map((x) => x.id).join('|')],
    enabled: topCategories.length > 0,
    queryFn: async () => {
      return Promise.all(
        topCategories.map(async (category, idx) => {
          const [categoryCardResult, categoryAdsResult] = await Promise.allSettled([
            categoriesApi.getCategoryById({
              id: category.id,
              market: HOME_MARKET,
              locale,
            }),
            adsApi.getAds({ categoryId: category.id, limit: 1 }),
          ]);
          const ad =
            categoryAdsResult.status === 'fulfilled' && categoryAdsResult.value.data.length > 0
              ? categoryAdsResult.value.data[0]
              : undefined;
          const categoryTitle =
            categoryCardResult.status === 'fulfilled'
              ? safeText(categoryCardResult.value.title)
              : '';
          const resolvedLabel = resolveCategoryLabel(category, idx, categoryTitle);
          const fallbackOffer: HomeSectionItem = {
            id: `cat-offer-${category.id}`,
            title: resolvedLabel,
            subtitle: '',
            priceText: '',
          };
          return {
            id: category.id,
            label: resolvedLabel,
            image: pickCategoryImage(category.slug),
            tileBackgroundColor: pickCategoryTileColor(idx),
            offer: ad
              ? mapAdToHomeItem(ad, idx, { listRowKey: `home-cat-offer-${category.id}` })
              : fallbackOffer,
          } as HomeCategory;
        })
      );
    },
    retry: 1,
    staleTime: 60_000,
    gcTime: 30 * 60_000,
  });

  const featuredItems = useMemo(
    () =>
      (featuredQuery.data?.data ?? [])
        .slice(0, HOME_FEATURED_LIMIT)
        .map((ad, i) =>
          mapAdToHomeItem(ad, i, { listRowKey: `home-featured-${i}-${String(ad.id ?? i)}` })
        ),
    [featuredQuery.data?.data]
  );
  const adsItems = useMemo(
    () =>
      (adsFeedQuery.data?.pages ?? []).flatMap((p, pageIndex) =>
        (p.data ?? []).map((ad, rowIndex) =>
          mapAdToHomeItem(ad, pageIndex * 1_000_000 + rowIndex, {
            listRowKey: `home-feed-${pageIndex}-${rowIndex}-${String(ad.id ?? rowIndex)}`,
          })
        )
      ),
    [adsFeedQuery.data?.pages]
  );
  /** Все подгруженные страницы ленты — иначе «Показать ещё» не увеличивает сетку (раньше были только первые N). */
  const recommendationsItems = useMemo(() => adsItems, [adsItems]);
  const primaryFeedItems = adsItems.length > 0 ? adsItems : featuredItems;
  const categories = categoriesDetailsQuery.data ?? [];

  const accordionVisibleCap = useMemo(
    () => Math.max(HOME_ACCORDION_LIMIT, adsItems.length),
    [adsItems.length]
  );

  const vm = useMemo<HomeViewModel>(() => {
    return {
      title: i18n._('Главная'),
      subtitle: i18n._('Подборки по категориям и рекомендации'),
      categories,
      accordionTitle: i18n._('Популярные предложения'),
      accordionItems: primaryFeedItems.slice(0, accordionVisibleCap),
      featuredTitle: i18n._('Для вас'),
      featuredItems,
      recommendationsTitle: i18n._('Рекомендации для вас'),
      recommendationsItems,
    };
  }, [accordionVisibleCap, categories, featuredItems, i18n, primaryFeedItems, recommendationsItems]);

  const categoriesLoading = categoriesTreeQuery.isLoading || categoriesDetailsQuery.isLoading;
  const categoriesError = categoriesTreeQuery.isError || categoriesDetailsQuery.isError;
  const featuredLoading = featuredQuery.isLoading;
  const featuredError = featuredQuery.isError;
  const adsLoading = adsFeedQuery.isLoading;
  const adsError = adsFeedQuery.isError;

  const isInitialLoading = categoriesLoading || featuredLoading || adsLoading;
  const isFetching =
    categoriesTreeQuery.isFetching ||
    categoriesDetailsQuery.isFetching ||
    featuredQuery.isFetching ||
    adsFeedQuery.isFetching;

  const isAllEmpty =
    !isInitialLoading &&
    vm.categories.length === 0 &&
    vm.featuredItems.length === 0 &&
    vm.recommendationsItems.length === 0 &&
    vm.accordionItems.length === 0;

  const onLoadMoreRecommendations = () => {
    if (adsFeedQuery.hasNextPage && !adsFeedQuery.isFetchingNextPage) {
      void adsFeedQuery.fetchNextPage();
    }
  };

  const onRetryAll = () => {
    void categoriesTreeQuery.refetch();
    void categoriesDetailsQuery.refetch();
    void featuredQuery.refetch();
    void adsFeedQuery.refetch();
  };

  return useMemo(
    () => ({
      vm,
      isInitialLoading,
      isFetching,
      isAllEmpty,
      canLoadMoreRecommendations: Boolean(adsFeedQuery.hasNextPage),
      onLoadMoreRecommendations,
      onRetryAll,
      status: {
        subcategories: {
          isLoading: categoriesLoading,
          isError: categoriesError,
          isEmpty: !categoriesLoading && vm.categories.length === 0,
        },
        featured: {
          isLoading: featuredLoading,
          isError: featuredError,
          isEmpty: !featuredLoading && vm.featuredItems.length === 0,
        },
        accordion: {
          isLoading: adsLoading,
          isError: adsError,
          isEmpty: !adsLoading && vm.accordionItems.length === 0,
        },
        recommendations: {
          isLoading: adsLoading || adsFeedQuery.isFetchingNextPage,
          isError: adsError,
          isEmpty: !adsLoading && vm.recommendationsItems.length === 0,
        },
      },
    }),
    [
      adsError,
      adsFeedQuery.hasNextPage,
      adsFeedQuery.isFetchingNextPage,
      categoriesError,
      categoriesLoading,
      featuredError,
      featuredLoading,
      isAllEmpty,
      isFetching,
      isInitialLoading,
      onLoadMoreRecommendations,
      onRetryAll,
      vm,
    ]
  );
}
