import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useMemo, useState } from 'react';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';
import { useSearch } from '@/core/react/contexts/SearchContext';

import type { AppStackParamList } from '@/navigation/types';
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

import { CategoryFiltersWrapper } from './CategoryFilters.wrapper';

type Props = NativeStackScreenProps<AppStackParamList, 'CategoryFilters'>;

export function CategoryFiltersScreen({ navigation, route }: Props) {
  const { i18n } = useLingui();
  const { searchQueries, actions } = useSearch();
  const [remoteLatestQuery, setRemoteLatestQuery] = useState<FamousSearchQuery | null>(null);

  const vm = useMemo(() => buildCategoryFiltersVm(i18n), [i18n]);
  // TODO: replace with backend-provided options when endpoint is ready.
  const diagonalOptions = DIAGONAL_OPTIONS;

  const focusSavedSearchKey = route.params?.focusSavedSearchKey;
  const initialCategoryLabel = route.params?.initialCategoryLabel;

  const queriesForInitial = useMemo(() => {
    const merged = remoteLatestQuery ? [...searchQueries, remoteLatestQuery] : searchQueries;
    if (!focusSavedSearchKey) return merged;
    const match = searchQueries.find((q) => getSavedSearchQueryKey(q) === focusSavedSearchKey);
    return match ? [match] : merged;
  }, [focusSavedSearchKey, remoteLatestQuery, searchQueries]);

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

  const initialValues = useMemo(
    () =>
      getInitialValuesFromSearchQueries(queriesForInitial, {
        category: initialCategoryLabel ?? vm.selectedCategory,
        location: vm.selectedLocation,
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
      }),
    [diagonalOptions, initialCategoryLabel, queriesForInitial, vm.selectedCategory, vm.selectedLocation]
  );

  useEffect(() => {
    trackCategoryFiltersOpen({
      hasPrefill: searchQueries.length > 0,
      savedQueriesCount: searchQueries.length,
    });
  }, [searchQueries.length]);

  return (
    <CategoryFiltersWrapper
      vm={vm}
      diagonalOptions={diagonalOptions}
      initialValues={initialValues}
      pickedMap={route.params?.pickedMap}
      onOpenMapPicker={(source, current) => {
        const loc = initialValues.location?.trim() ?? '';
        const cityLabel = loc.includes(',') ? loc.split(',')[0]!.trim() : loc.length > 0 ? loc : undefined;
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
      onClear={() => undefined}
      onApplyDraft={(draft) => {
        const payload = buildCategoryFiltersApplyPayload(draft);
        trackCategoryFiltersApply({
          mapSource: payload.mapSource,
          hasMapPoint: payload.mapPoint != null,
        });
        const normalized = normalizeFilterPayload(payload, i18n._(t`Фильтры`));
        actions.addSearchQuery(normalized);
        void categoryFiltersApi.saveLatest(normalized);
        // if (__DEV__) {
        //   Alert.alert(i18n._(t`Результат фильтра`), JSON.stringify(normalized, null, 2));
        // }
        navigation.goBack();
      }}
    />
  );
}
