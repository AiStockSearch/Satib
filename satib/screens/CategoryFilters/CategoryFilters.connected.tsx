import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useQuery } from '@tanstack/react-query';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';
import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { useSearch } from '@/core/react/contexts/SearchContext';

import { adsApi } from '@/api/ads';
import { categoriesApi } from '@/api/categories';
import { findPathToCategoryId, mapCategoryTreeDtoToWizardNode } from '@/features/listing-wizard';
import { useSatibRuntimeSettings } from '@/hooks/useSatibRuntimeSettings';
import type { HomeStackParamList } from '@/navigation/types';
import { APP_ROUTER } from '@/constants/ROUTER';
import { getSavedSearchQueryKey } from '@/utils/savedSearchQueries';
import { getInitialValuesFromSearchQueries, normalizeFilterPayload } from '@/utils/searchFilters';
import type { FamousSearchQuery } from '@/core/datastore/types';
import { buildCategoryFiltersApplyPayload } from '@/screens/CategoryFilters/utils/categoryFiltersViewUtils';
import { buildCategoryFiltersVm } from '@/screens/CategoryFilters/utils/categoryFiltersVm';
import {
  trackCategoryFiltersApply,
  trackCategoryFiltersMapSourceSelected,
  trackCategoryFiltersOpen,
} from '@/utils/categoryFiltersAnalytics';
import { categoryFiltersApi } from '@/utils/categoryFiltersApi';
import { DIAGONAL_OPTIONS } from '@/screens/CategoryFilters/CategoryFilters.constants';

import { buildHomeSearchParamsFromCategoryFiltersApply } from '@/screens/CategoryFilters/utils/buildHomeSearchParamsFromCategoryFiltersApply';
import { CategoryFiltersWrapper } from './CategoryFilters.wrapper';
import { useBottomTabsVisibility } from '@/hooks/useBottomTabsVisibility';
import { useFocusEffect } from '@react-navigation/native';
import { createCategoryFiltersDefaultInitialValues } from '@/screens/CategoryFilters/hooks/useCategoryFiltersState';
type Props = NativeStackScreenProps<HomeStackParamList, 'CategoryFilters'>;

export function deriveCityLabel(value: string): string | undefined {
  const normalized = value.trim();
  if (normalized.length === 0) return undefined;
  return normalized.includes(',') ? normalized.split(',')[0]!.trim() : normalized;
}

export function CategoryFiltersScreen({ navigation, route }: Props) {
  const { i18n } = useLingui();
  const { searchQueries, actions } = useSearch();
  const [remoteLatestQuery, setRemoteLatestQuery] = useState<FamousSearchQuery | null>(null);
  const [resetSeed, setResetSeed] = useState(0);
  const [forceDefaultInitialValues, setForceDefaultInitialValues] = useState(false);
  const { hideBottomTabs, showBottomTabs } = useBottomTabsVisibility();

  const vm = useMemo(() => buildCategoryFiltersVm(i18n), [i18n, i18n.locale]);
  const settings = useSatibRuntimeSettings();
  const treeQuery = useQuery({
    queryKey: ['listing-wizard', 'categories-tree', settings.market, settings.locale, settings.versionTree],
    queryFn: () =>
      categoriesApi.getCategoriesTree({
        market: settings.market,
        locale: settings.locale,
        version: settings.versionTree,
      }),
    staleTime: 30 * 60 * 1000,
    retry: 1,
  });

  const regionsTreeQuery = useQuery({
    queryKey: ['ads', 'regions-tree'],
    queryFn: () => adsApi.getAdsRegionsTree(),
    staleTime: 60 * 60 * 1000,
    retry: 1,
  });
  const categoryTreeRoot = useMemo(
    () => (treeQuery.data?.root ? mapCategoryTreeDtoToWizardNode(treeQuery.data.root) : null),
    [treeQuery.data?.root],
  );

  const diagonalOptions = DIAGONAL_OPTIONS;

  const focusSavedSearchKey = route.params?.focusSavedSearchKey;
  const initialCategoryLabel = route.params?.initialCategoryLabel;
  const initialCategoryId = route.params?.initialCategoryId?.trim();

  const queriesForInitial = useMemo(() => {
    const merged = remoteLatestQuery ? [...searchQueries, remoteLatestQuery] : searchQueries;
    if (!focusSavedSearchKey) return merged;
    const match = searchQueries.find((q) => getSavedSearchQueryKey(q) === focusSavedSearchKey);
    return match ? [match] : merged;
  }, [focusSavedSearchKey, remoteLatestQuery, searchQueries]);

  useFocusEffect(
    React.useCallback(() => {
      hideBottomTabs();
      return () => {
        showBottomTabs();
        setForceDefaultInitialValues(true);
        setResetSeed((prev) => prev + 1);
      };
    }, [hideBottomTabs, showBottomTabs])
  );

  useEffect(() => {
    let active = true;
    void categoryFiltersApi.loadLatest().then((query) => {
      if (!active || !query) return;
      setRemoteLatestQuery(query);
    });
    return () => {
      active = false;
    };
  }, []);

  const initialValues = useMemo(() => {
    const base = getInitialValuesFromSearchQueries(queriesForInitial, {
      category: initialCategoryLabel ?? vm.selectedCategory,
      location: vm.selectedLocation,
      locationSearchRegionSlug: '',
      locationCountryId: '',
      locationDistrictId: '',
      minPrice: '',
      maxPrice: '',
      condition: 'any',
      diagonal: diagonalOptions[0] ? [diagonalOptions[0]] : [],
      processorManufacturers: ['cyrix'],
      processorModels: [],
      ratingFrom: '0',
      ratingTo: '10',
      exchangeEnabled: false,
      mapSource: 'list',
      mapLat: '',
      mapLng: '',
      mapAddress: '',
    });

    if (!initialCategoryId || !categoryTreeRoot) {
      return base;
    }

    const path = findPathToCategoryId(categoryTreeRoot, initialCategoryId);
    if (!path || path.length === 0) {
      return base;
    }

    const leafTitle = path[path.length - 1]?.title?.trim() ?? '';
    return {
      ...base,
      categoryPath: path,
      category: leafTitle || base.category,
    };
  }, [
    categoryTreeRoot,
    diagonalOptions,
    initialCategoryId,
    initialCategoryLabel,
    queriesForInitial,
    vm.selectedCategory,
    vm.selectedLocation,
  ]);

  const defaultInitialValues = useMemo(
    () => createCategoryFiltersDefaultInitialValues(initialValues),
    [initialValues]
  );
  const effectiveInitialValues = forceDefaultInitialValues ? defaultInitialValues : initialValues;

  useEffect(() => {
    trackCategoryFiltersOpen({
      hasPrefill: searchQueries.length > 0,
      savedQueriesCount: searchQueries.length,
    });
  }, [searchQueries.length]);

  const onCategorySlotBlocked = useCallback(
    (reason: 'need_category' | 'need_depth') => {
      if (reason === 'need_category') {
        showBriefHintToast(i18n._(t`Сначала выберите категорию`));
        return;
      }
      showBriefHintToast(i18n._(t`Сначала выберите полный путь категории`));
    },
    [i18n, i18n.locale],
  );

  return (
      <CategoryFiltersWrapper
        key={`category-filters-wrapper-${resetSeed}`}
        vm={vm}
        locale={i18n.locale ?? 'ru'}
        categoryTreeRoot={categoryTreeRoot}
        categoryTreeLoading={treeQuery.isLoading}
        categoryTreeError={treeQuery.isError}
        onCategoryTreeRetry={() => void treeQuery.refetch()}
        adsRegionsTree={regionsTreeQuery.data}
        adsRegionsTreeLoading={regionsTreeQuery.isLoading}
        adsRegionsTreeError={regionsTreeQuery.isError}
        onAdsRegionsTreeRetry={() => void regionsTreeQuery.refetch()}
        diagonalOptions={diagonalOptions}
        initialValues={effectiveInitialValues}
        pickedMap={route.params?.pickedMap}
        onOpenMapPicker={(source, current) => {
          const cityLabel = deriveCityLabel(current.address);
          navigation.navigate(APP_ROUTER.CategoryFiltersMapPicker, {
            source,
            initialAddress: current.address,
            initialLat: current.lat === '' ? undefined : Number(current.lat),
            initialLng: current.lng === '' ? undefined : Number(current.lng),
            cityLabel,
            activeFiltersCount:
              searchQueries.length > 0 ? Math.min(99, searchQueries.length) : current.lat ? 1 : undefined,
          });
        }}
        onMapSourceSelected={(source) => {
          trackCategoryFiltersMapSourceSelected(source);
        }}
        onClose={() => navigation.goBack()}
        onClear={() => {
          setRemoteLatestQuery(null);
          setForceDefaultInitialValues(true);
          setResetSeed((prev) => prev + 1);
        }}
        onCategorySlotBlocked={onCategorySlotBlocked}
        onApplyDraft={(draft) => {
          const payload = buildCategoryFiltersApplyPayload(draft);
          trackCategoryFiltersApply({
            mapSource: payload.mapSource,
            hasMapPoint: payload.mapPoint != null,
          });
          const normalized = normalizeFilterPayload(payload, i18n._(t`Фильтры`));
          actions.addSearchQuery(normalized);
          void categoryFiltersApi.saveLatest(normalized);
          const homeSearchParams = buildHomeSearchParamsFromCategoryFiltersApply(draft);
          navigation.navigate(APP_ROUTER.HomeSearch, {
            searchQuery: route.params?.searchQuery ?? '',
            initialCategoryId: homeSearchParams.searchCategoryId ?? initialCategoryId,
            initialCategoryLabel: draft.selectedCategory,
            ...homeSearchParams,
          });
        }}
      />

  );
}
