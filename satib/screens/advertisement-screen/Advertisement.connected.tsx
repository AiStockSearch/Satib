import React, { memo, useCallback, useMemo, useRef, useState, type ReactElement } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import type { ScrollPaginatedFlatListHandle } from '@/wrapper/ScrollPaginatedFlatList';
import { useColorScheme } from '@/components/useColorScheme';
import { useModalVisible } from '@/wrapper/Modal/action.modal';
import type { AppStackParamList } from '@/navigation/types';

import { AdvertisementScreenView } from '@/screens/advertisement-screen/Advertisement.screen';
import type { AdvertisementItemModel, AdvertisementSortKey, AdvertisementViewProps } from '@/types/advertisementScreen.types';
import { sortAdvertisements } from './Advertisement.sorting.utils';

const PAGE_SIZE = 10;
const TOTAL_ITEMS = 45;
const SORTING_OPTION_TO_KEY: Record<string, AdvertisementSortKey> = {
  new: 'new',
  old: 'old',
  positive: 'positive',
  negative: 'negative',
  'with-photo': 'with-photo',
};
const DEFAULT_SORT_KEY: AdvertisementSortKey = 'new';

function AdvertisementScreenInner(): ReactElement {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { visible: sortingModalVisible, show: showSortingModal, hide: hideSortingModal } = useModalVisible();

  const screenBg = scheme === 'dark' ? 'rgba(255,255,255,0.03)' : '#F2F3F5';
  const headerTitle = i18n._(t`Мои объявления`);
  const [selectedSortKey, setSelectedSortKey] = useState<AdvertisementSortKey>(DEFAULT_SORT_KEY);
  const selectedSortLabel = useMemo(() => {
    switch (selectedSortKey) {
      case 'new':
        return i18n._(t`Новые`);
      case 'old':
        return i18n._(t`Старые`);
      case 'positive':
        return i18n._(t`Положительные`);
      case 'negative':
        return i18n._(t`Отрицательные`);
      case 'with-photo':
        return i18n._(t`С фото`);
      default:
        return i18n._(t`Новые`);
    }
  }, [i18n, selectedSortKey]);
  const filterLabel = useMemo(
    () => `${i18n._(t`Сортировать по`)}: ${selectedSortLabel}`,
    [i18n, selectedSortLabel],
  );

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Profile');
  }, [navigation]);

  const onPressFilter = useCallback(() => {
    showSortingModal();
  }, [showSortingModal]);
  const onPressSearch = useCallback(() => undefined, []);
  const onPressAdvertise = useCallback((_id: string) => undefined, []);
  const onPressEdit = useCallback((_id: string) => undefined, []);
  const onPressDelete = useCallback((_id: string) => undefined, []);
  const onPressMore = useCallback((_id: string) => undefined, []);

  const fullCatalog = useMemo<AdvertisementItemModel[]>(() => {
    const out: AdvertisementItemModel[] = [];
    for (let i = 0; i < TOTAL_ITEMS; i += 1) {
      const moderated = i % 4 === 1;
      out.push({
        id: `ad-${i + 1}`,
        title: `HP Pavilion 15, объявление ${i + 1}...`,
        priceText: '278 878 сум',
        locationText: 'Ташкент, Алмазарский р-н',
        createdAt: new Date(Date.UTC(2026, 2, 1, 12, 0, 0) + i * 3600_000).toISOString(),
        score: i % 2 === 0 ? i : -i,
        hasPhoto: i % 3 !== 0,
        status: moderated ? 'moderation' : 'active',
        statusText: moderated ? 'Проверяется модератором' : 'Активно еще 13 дней',
        statusHint: moderated ? 'Обычно это занимает до 24 часов' : undefined,
        counts: { views: i, likes: i, calls: i, messages: i },
      });
    }
    return out;
  }, []);

  const sortedCatalog = useMemo(
    () => sortAdvertisements(fullCatalog, selectedSortKey),
    [fullCatalog, selectedSortKey],
  );
  const items = useMemo(() => sortedCatalog.slice(0, PAGE_SIZE), [sortedCatalog]);

  const listRef = useRef<ScrollPaginatedFlatListHandle<AdvertisementItemModel>>(null);
  const loadedEndRef = useRef(PAGE_SIZE);
  const [listHasMore, setListHasMore] = useState(true);

  const onSelectSorting = useCallback((id: string) => {
    const next = SORTING_OPTION_TO_KEY[id];
    if (!next) return;
    setSelectedSortKey(next);
  }, []);

  const onListLoadMore = useCallback(() => {
    const end = loadedEndRef.current;
    if (end >= sortedCatalog.length) {
      listRef.current?.cancelLoadMore();
      setListHasMore(false);
      return;
    }

    setTimeout(() => {
      const next = Math.min(end + PAGE_SIZE, sortedCatalog.length);
      const slice = sortedCatalog.slice(end, next);
      loadedEndRef.current = next;
      if (next >= sortedCatalog.length) {
        setListHasMore(false);
      }
      listRef.current?.appendItems(slice);
    }, 400);
  }, [sortedCatalog]);

  React.useEffect(() => {
    loadedEndRef.current = PAGE_SIZE;
    setListHasMore(sortedCatalog.length > PAGE_SIZE);
  }, [selectedSortKey, sortedCatalog.length]);

  const viewProps = useMemo<AdvertisementViewProps>(() => {
    return {
      screenBg,
      headerTitle,
      cartCount: 5,
      filterLabel,
      items,
      listRef,
      listHasMore,
      onListLoadMore,
      onPressBack,
      onPressFilter,
      onPressSearch,
      onPressAdvertise,
      onPressEdit,
      onPressDelete,
      onPressMore,
      sortingModalVisible,
      onCloseSortingModal: hideSortingModal,
      onSelectSorting,
    };
  }, [
    filterLabel,
    headerTitle,
    items,
    listHasMore,
    onListLoadMore,
    onPressAdvertise,
    onPressBack,
    onPressDelete,
    onPressEdit,
    onPressFilter,
    onPressMore,
    onPressSearch,
    onSelectSorting,
    hideSortingModal,
    sortingModalVisible,
    screenBg,
  ]);

  return (
    <AdvertisementScreenView {...viewProps} />
  );
}

export default memo(AdvertisementScreenInner);
