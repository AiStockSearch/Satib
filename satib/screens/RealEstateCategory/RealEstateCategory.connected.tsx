import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useMemo, useState } from 'react';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';

import { useSearch } from '@/core/react/contexts/SearchContext';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppStackParamList } from '@/navigation/types';
import type { AppHeaderAction } from '@/wrapper/AppHeader/AppHeader.types';
import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';

import { RealEstateCategoryView } from './RealEstateCategory.screen';
import type { HomeCategory, HomeSectionItem } from '@/screens/Home/Home.types';
import { buildDefaultCategoryFiltersPayload } from '@/screens/CategoryFilters/utils/categoryFiltersViewUtils';
import {
  countActiveFilterDimensions,
  getLastSearchFilterPayload,
} from '@/utils/searchFilters';

type Props = NativeStackScreenProps<AppStackParamList, 'RealEstateCategory'>;

export function RealEstateCategoryScreen({ navigation }: Props) {
  const { i18n } = useLingui();
  const { searchQueries } = useSearch();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSortId, setSelectedSortId] = useState('new');
  const baselineFilters = useMemo(() => buildDefaultCategoryFiltersPayload(i18n), [i18n]);
  const sortOptions = useMemo<SortSelectOption[]>(
    () => [
      { id: 'new', label: i18n._(t`Новые`) },
      { id: 'old', label: i18n._(t`Старые`) },
      { id: 'positive', label: i18n._(t`Положительные`) },
      { id: 'negative', label: i18n._(t`Отрицательные`) },
      { id: 'with-photo', label: i18n._(t`С фото`) },
    ],
    [i18n]
  );
  const selectedSortLabel = useMemo(() => {
    const selected = sortOptions.find((x) => x.id === selectedSortId);
    return selected?.label ?? i18n._(t`Новые`);
  }, [i18n, selectedSortId, sortOptions]);

  const activeFiltersCount = useMemo(() => {
    const applied = getLastSearchFilterPayload(searchQueries);
    if (!applied) return 0;
    return countActiveFilterDimensions(applied, baselineFilters);
  }, [searchQueries, baselineFilters]);

  const vm = useMemo(() => {
    const img = require('@/assets/images/values/image.png');

    const mkOffer = (
      id: string,
      title: string,
      subtitle: string,
      priceText: string,
      extra?: Partial<HomeSectionItem>
    ): HomeSectionItem => ({
      id,
      title,
      subtitle,
      priceText,
      image: img,
      ...extra,
    });

    const subOffers = {
      a: mkOffer('re-sub-a', i18n._(t`Квартиры`), '', ''),
      b: mkOffer('re-sub-b', i18n._(t`Дома и дачи`), '', ''),
      c: mkOffer('re-sub-c', i18n._(t`Участки`), '', ''),
      d: mkOffer('re-sub-d', i18n._(t`Коммерция`), '', ''),
      e: mkOffer('re-sub-e', i18n._(t`Аренда`), '', ''),
      f: mkOffer('re-sub-f', i18n._(t`Новостройки`), '', ''),
    };

    const subcategories: HomeCategory[] = [
      { id: 're-sub-apartments', label: i18n._(t`Квартиры`), image: img, offer: subOffers.a },
      { id: 're-sub-houses', label: i18n._(t`Дома`), image: img, offer: subOffers.b },
      { id: 're-sub-land', label: i18n._(t`Участки`), image: img, offer: subOffers.c },
      { id: 're-sub-commercial', label: i18n._(t`Коммерция`), image: img, offer: subOffers.d },
      { id: 're-sub-rent', label: i18n._(t`Аренда`), image: img, offer: subOffers.e },
      { id: 're-sub-new', label: i18n._(t`Новостройки`), image: img, offer: subOffers.f },
    ];

    const acc1 = mkOffer(
      're-acc-1',
      i18n._(t`Квартира в новостройке`),
      i18n._(t`92 м² • 5 этаж • Ташкент`),
      '',
      { badge: i18n._(t`Популярное`) }
    );
    const acc2 = mkOffer('re-acc-2', i18n._(t`Дом с участком`), i18n._(t`6 соток • Чирчик`), '');
    const acc3 = mkOffer(
      're-acc-3',
      i18n._(t`Коммерческое помещение`),
      i18n._(t`120 м² • Центр`),
      '',
      { badge: i18n._(t`Скидка`) }
    );
    const acc4 = mkOffer('re-acc-4', i18n._(t`Студия у метро`), i18n._(t`Юнусабад • новый дом`), '');
    const acc5 = mkOffer(
      're-acc-5',
      i18n._(t`Таунхаус`),
      i18n._(t`Посёлок • охрана`),
      '',
      { badge: i18n._(t`Новое`) }
    );

    const accordionBase = [acc1, acc2, acc3, acc4, acc5];
    const accordionItems: HomeSectionItem[] = Array.from({ length: 18 }, (_, idx) => {
      const item = accordionBase[idx % accordionBase.length];
      return { ...item, id: `${item.id}-acc-${idx}` };
    });

    const recommendationsItems: HomeSectionItem[] = [
      mkOffer(
        're-rec-1',
        i18n._(t`3-комнатная квартира, 75 м²`),
        i18n._(t`Ташкент, Алмазарский р-н`),
        '278 878'
      ),
      mkOffer(
        're-rec-2',
        i18n._(t`Дом 120 м² с участком`),
        i18n._(t`Чирчик, 6 соток`),
        '1 250 000'
      ),
      mkOffer('re-rec-3', i18n._(t`Студия у метро`), i18n._(t`Ташкент, Юнусабад`), '95 000'),
      mkOffer('re-rec-4', i18n._(t`Офис 45 м²`), i18n._(t`Ташкент, бизнес-центр`), '420 000'),
      mkOffer('re-rec-5', i18n._(t`Участок ИЖС`), i18n._(t`10 соток, коммуникации`), '185 000'),
      mkOffer('re-rec-6', i18n._(t`Таунхаус`), i18n._(t`За городом, охраняемый посёлок`), '890 000'),
    ];

    return {
      categoryHeading: i18n._(t`Недвижимость`),
      subcategories,
      accordionTitle: i18n._(t`Популярные предложения`),
      accordionItems,
      recommendationsTitle: i18n._(t`Рекомендации для вас`),
      recommendationsItems,
      sortLabel: i18n._(t`Сортировать`),
      filtersLabel: i18n._(t`Фильтры`),
      activeFiltersCount,
      sortModalTitle: i18n._(t`Сортировка`),
      closeModalLabel: i18n._(t`Закрыть`),
    };
  }, [activeFiltersCount, i18n]);

  const onPressItem = useCallback(
    (item: HomeSectionItem) => {
      navigation.navigate(APP_ROUTER.Details, { itemId: item.id, title: item.title });
    },
    [navigation]
  );

  const onPressSubcategory = useCallback(
    (category: HomeCategory) => {
      navigation.navigate(APP_ROUTER.Details, {
        itemId: category.offer.id,
        title: category.label,
      });
    },
    [navigation]
  );

  const rightActions = useMemo(
    (): AppHeaderAction[] => [
      {
        key: 'notifications',
        testID: 'real-estate-category-notifications',
        accessibilityLabel: i18n._(t`Уведомления`),
        icon: { ios: 'bell', android: 'notifications', web: 'notifications' } as const,
        onPress: () => navigation.navigate(APP_ROUTER.Notifications),
        badge: 'dot',
      },
    ],
    [i18n, navigation]
  );

  const onSelectSort = useCallback((sortId: string) => setSelectedSortId(sortId), []);

  return (
    <RealEstateCategoryView
      vm={vm}
      searchQuery={searchQuery}
      onChangeSearchQuery={setSearchQuery}
      canGoBack={navigation.canGoBack()}
      onPressBack={() => navigation.goBack()}
      rightActions={rightActions}
      onPressSearchMenu={() => undefined}
      onPressFilters={() => navigation.navigate(APP_ROUTER.CategoryFilters)}
      onPressSubcategory={onPressSubcategory}
      onPressItem={onPressItem}
      selectedSortId={selectedSortId}
      sortDescription={selectedSortLabel}
      sortOptions={sortOptions}
      onSelectSort={onSelectSort}
      status={{
        subcategories: { isLoading: false, isError: false, isEmpty: vm.subcategories.length === 0 },
        sortFilter: { isLoading: false, isError: false, isEmpty: false },
        accordion: { isLoading: false, isError: false, isEmpty: vm.accordionItems.length === 0 },
        recommendations: { isLoading: false, isError: false, isEmpty: vm.recommendationsItems.length === 0 },
      }}
    />
  );
}
