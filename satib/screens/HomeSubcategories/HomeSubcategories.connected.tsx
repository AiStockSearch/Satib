import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useLingui } from '@lingui/react';
import React, { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';

import type { HomeStackParamList } from '@/navigation/types';
import { normalizeSatibApiLocale, normalizeSatibApiMarket } from '@/api/config';
import { categoriesApi } from '@/api/categories';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useMarket } from '@/core/react/contexts/MarketContext';

import type { HomeSubcategoriesItem } from './HomeSubcategories.screen';
import { HomeSubcategoriesView } from './HomeSubcategories.screen';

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

  const items = useMemo<HomeSubcategoriesItem[]>(() => {
    const children = query.data?.children ?? [];
    return children
      .map((x) => ({ id: x.id, title: x.title }))
      .filter((x) => Boolean(x.id) && Boolean(x.title));
  }, [query.data?.children]);

  return (
    <HomeSubcategoriesView
      title={title}
      isLoading={query.isLoading}
      isError={query.isError}
      items={items}
      onPressBack={() => navigation.goBack()}
      onRetry={() => void query.refetch()}
      onPressItem={(item) => {
        navigation.navigate(APP_ROUTER.CategoryFilters, { initialCategoryLabel: item.title });
      }}
    />
  );
}

