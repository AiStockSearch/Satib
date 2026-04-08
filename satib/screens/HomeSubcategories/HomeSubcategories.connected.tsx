import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useLingui } from '@lingui/react';
import React, { useMemo } from 'react';
import { useQuery, useQueries } from '@tanstack/react-query';

import type { HomeStackParamList } from '@/navigation/types';
import { normalizeSatibApiLocale, normalizeSatibApiMarket } from '@/api/config';
import { categoriesApi } from '@/api/categories';
import { adsApi } from '@/api/ads';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useMarket } from '@/core/react/contexts/MarketContext';

import type { HomeSubcategoriesItem } from './HomeSubcategories.screen';
import { HomeSubcategoriesView } from './HomeSubcategories.screen';
import {
  filterHomeSubcategoryItemsByAdsPresence,
  isHomeSubcategoriesAdsPresenceLoading,
} from './homeSubcategoriesFilterByAdsPresence';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeSubcategories'>;

const DEFAULT_VERSION = 24;

export function HomeSubcategoriesScreen({ navigation, route }: Props) {
  const { i18n } = useLingui();
  const locale = normalizeSatibApiLocale(i18n.locale);
  const { market: marketRaw } = useMarket();
  const market = normalizeSatibApiMarket(marketRaw);

  const categoryId = route.params?.categoryId;
  const title = route.params?.title?.trim() || i18n._('Категория');

  const query = useQuery({
    queryKey: ['home', 'subcategories', market, locale, categoryId ?? ''],
    enabled: Boolean(categoryId),
    queryFn: () =>
      categoriesApi.getCategoryById({
        id: String(categoryId),
        market,
        locale,
        version: DEFAULT_VERSION,
      }),
    retry: 1,
  });

  const itemsBase = useMemo<HomeSubcategoriesItem[]>(() => {
    const children = query.data?.children ?? [];
    return children
      .map((x) => ({ id: x.id, title: x.title }))
      .filter((x) => Boolean(x.id) && Boolean(x.title));
  }, [query.data?.children]);

  const presenceQueries = useQueries({
    queries: itemsBase.map((item) => ({
      queryKey: ['home', 'subcategory-has-ads', market, locale, item.id],
      queryFn: () => adsApi.getAds({ categoryId: item.id, limit: 1 }),
      enabled: Boolean(categoryId) && itemsBase.length > 0,
      staleTime: 60_000,
      retry: 1,
    })),
  });

  const presenceLoading = isHomeSubcategoriesAdsPresenceLoading(itemsBase.length, presenceQueries);

  const items = useMemo(
    () => filterHomeSubcategoryItemsByAdsPresence(itemsBase, presenceQueries),
    [itemsBase, presenceQueries]
  );

  const isLoading = query.isLoading || presenceLoading;

  return (
    <HomeSubcategoriesView
      title={title}
      isLoading={isLoading}
      isError={query.isError}
      items={items}
      onPressBack={() => navigation.goBack()}
      onRetry={() => void query.refetch()}
      onPressItem={(item) => {
        navigation.navigate(APP_ROUTER.CategoryFilters, {
          initialCategoryLabel: item.title,
          initialCategoryId: item.id,
        });
      }}
    />
  );
}
