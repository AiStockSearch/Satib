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
import type { AdvertisementStatusStatItem, ListingActionItem } from '@/components/Modal';
import type { AdvertisementItemModel, AdvertisementSortKey, AdvertisementViewProps } from '@/types/advertisementScreen.types';
import { sortAdvertisements } from './Advertisement.sorting.utils';
import type { SearchItem } from '@/components/Modal/SearchableListModal';
import {
  trackSearchModalClose,
  trackSearchModalLoadMore,
  trackSearchModalOpen,
  trackSearchModalQueryChange,
  trackSearchModalSelect,
} from '@/utils/searchModalAnalytics';

const PAGE_SIZE = 10;
const TOTAL_ITEMS = 45;
const SEARCH_PAGE_SIZE = 12;
const SEARCH_MODAL_ID = 'advertisement-brand-search';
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
  const { visible: searchModalVisible, show: showSearchModal, hide: hideSearchModal } = useModalVisible();
  const { visible: activePromotionsModalVisible, show: showActivePromotionsModal, hide: hideActivePromotionsModal } = useModalVisible();
  const { visible: listingActionsModalVisible, show: showListingActionsModal, hide: hideListingActionsModal } = useModalVisible();
  const { visible: deactivateModalVisible, show: showDeactivateModal, hide: hideDeactivateModal } = useModalVisible();
  const { visible: statusListModalVisible, show: showStatusListModal, hide: hideStatusListModal } = useModalVisible();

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
  const allBrands = React.useMemo<SearchItem[]>(
    () =>
      [
        'Apple (iPhone)', 'Xiaomi', 'Redmi', 'Poco', 'Realme', 'Oppo', 'Vivo', 'Huawei', 'Honor', 'Tecno',
        'Infinix', 'Itel', 'Nokia', 'Samsung', 'OnePlus', 'Google Pixel', 'Sony', 'Asus', 'Lenovo', 'Motorola',
      ].map((label, idx) => ({ id: `brand-${idx + 1}`, label, keywords: [label.toLowerCase()] })),
    [],
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [searchModalItems, setSearchModalItems] = useState<SearchItem[]>([]);
  const [searchModalLoading, setSearchModalLoading] = useState(false);
  const [searchModalErrorText, setSearchModalErrorText] = useState<string | null>(null);
  const [searchModalHasMore, setSearchModalHasMore] = useState(false);
  const activeRequestIdRef = useRef(0);
  const loadedSearchEndRef = useRef(0);
  const searchModalCloseReasonRef = useRef<'close_button' | 'single_select'>('close_button');

  const filterBrandsByQuery = useCallback(
    (query: string) => allBrands.filter((x) => x.label.toLowerCase().includes(query.trim().toLowerCase())),
    [allBrands],
  );

  const requestSearchPage = useCallback(
    (query: string, mode: 'replace' | 'append') => {
      const requestId = activeRequestIdRef.current + 1;
      activeRequestIdRef.current = requestId;
      setSearchModalLoading(true);
      setSearchModalErrorText(null);

      setTimeout(() => {
        // latest-only guard: ignore stale responses
        if (activeRequestIdRef.current !== requestId) {
          return;
        }
        const filtered = filterBrandsByQuery(query);
        if (mode === 'replace') {
          const firstPage = filtered.slice(0, SEARCH_PAGE_SIZE);
          loadedSearchEndRef.current = firstPage.length;
          setSearchModalItems(firstPage);
          setSearchModalHasMore(firstPage.length < filtered.length);
        } else {
          const currentEnd = loadedSearchEndRef.current;
          const nextEnd = Math.min(currentEnd + SEARCH_PAGE_SIZE, filtered.length);
          const nextPage = filtered.slice(currentEnd, nextEnd);
          loadedSearchEndRef.current = nextEnd;
          setSearchModalItems((prev) => [...prev, ...nextPage]);
          setSearchModalHasMore(nextEnd < filtered.length);
        }
        setSearchModalLoading(false);
      }, 250);
    },
    [filterBrandsByQuery],
  );

  const onPressSearch = useCallback(() => {
    trackSearchModalOpen({ modalId: SEARCH_MODAL_ID, mode: 'single', source: 'remote' });
    showSearchModal();
    setSearchQuery('');
    requestSearchPage('', 'replace');
  }, [requestSearchPage, showSearchModal]);

  const onSearchModalQueryChange = useCallback(
    (query: string) => {
      setSearchQuery(query);
      trackSearchModalQueryChange({ modalId: SEARCH_MODAL_ID, queryLength: query.length, source: 'remote' });
      requestSearchPage(query, 'replace');
    },
    [requestSearchPage],
  );

  const onSearchModalLoadMore = useCallback(() => {
    trackSearchModalLoadMore({ modalId: SEARCH_MODAL_ID, source: 'remote', hasMoreBefore: searchModalHasMore });
    if (!searchModalHasMore || searchModalLoading) return;
    requestSearchPage(searchQuery, 'append');
  }, [requestSearchPage, searchModalHasMore, searchModalLoading, searchQuery]);

  const onSearchModalRetry = useCallback(() => {
    requestSearchPage(searchQuery, 'replace');
  }, [requestSearchPage, searchQuery]);

  const onSearchModalSelect = useCallback((selectedIds: string[]) => {
    const selectedId = selectedIds[0];
    if (!selectedId) return;
    trackSearchModalSelect({ modalId: SEARCH_MODAL_ID, itemId: selectedId, mode: 'single', selectedCount: 1 });
    searchModalCloseReasonRef.current = 'single_select';
  }, []);

  const onCloseSearchModal = useCallback(() => {
    trackSearchModalClose({ modalId: SEARCH_MODAL_ID, reason: searchModalCloseReasonRef.current });
    searchModalCloseReasonRef.current = 'close_button';
    hideSearchModal();
  }, [hideSearchModal]);
  const onPressAdvertise = useCallback((_id: string) => undefined, []);
  const onPressEdit = useCallback((_id: string) => undefined, []);
  const onPressDelete = useCallback((_id: string) => {
    showDeactivateModal();
  }, [showDeactivateModal]);
  const onPressMore = useCallback((_id: string) => {
    showListingActionsModal();
  }, [showListingActionsModal]);
  const onPressHeaderStatus = useCallback(() => {
    showStatusListModal();
  }, [showStatusListModal]);
  const activePromotionsItems = useMemo(
    () => [
      { id: 'top', title: 'Поднятие в топ', statusText: 'Осталось: 30 дней', iconName: 'chart.bar.fill', iconColor: '#6EC684', iconBg: 'rgba(110,198,132,0.18)' as const },
      { id: 'price', title: 'Выделение цены', statusText: 'Осталось: 1 день', statusColor: '#DA354D', iconName: 'tag.fill', iconColor: '#F0A85E', iconBg: 'rgba(240,168,94,0.18)' as const },
      { id: 'color', title: 'Выделение цветом', statusText: 'Осталось: 3 дня', statusColor: '#FF9B21', iconName: 'pencil.and.outline', iconColor: '#68B5EA', iconBg: 'rgba(104,181,234,0.18)' as const },
      { id: 'urgent', title: 'Срочное', statusText: 'Осталось: 30 дней', iconName: 'bolt.fill', iconColor: '#F4C94F', iconBg: 'rgba(244,201,79,0.18)' as const },
      { id: 'reels', title: 'Reels', statusText: 'Срок истек', statusColor: '#DA354D', iconName: 'play.rectangle.fill', iconColor: '#DC8195', iconBg: 'rgba(220,129,149,0.18)' as const },
      { id: 'autorenew', title: 'Автопродление', statusText: 'Включено', statusColor: '#949DA5', iconName: 'arrow.triangle.2.circlepath', iconColor: '#B18DDF', iconBg: 'rgba(177,141,223,0.18)' as const },
    ],
    [],
  );
  const listingActionItems = useMemo<ListingActionItem[]>(
    () => [
      { id: 'edit', label: 'Редактировать', iconName: 'pencil.and.outline' },
      { id: 'autorenew', label: 'Включить автопродление', iconName: 'arrow.triangle.2.circlepath' },
      { id: 'promotions', label: 'Активные продвижения', iconName: 'bolt' },
      { id: 'deactivate', label: 'Деактивировать', iconName: 'trash', iconColor: '#DA354D', textColor: '#DA354D' },
    ],
    [],
  );
  const statusListItems = useMemo<AdvertisementStatusStatItem[]>(
    () => [
      { id: 'all', label: 'Все объявления', count: 2 },
      { id: 'active', label: 'Активные', count: 1 },
      { id: 'inactive', label: 'Неактивные', count: 0 },
      { id: 'moderation', label: 'На модерации', count: 1 },
      { id: 'archive', label: 'Архив', count: 0 },
    ],
    [],
  );
  const onSelectStatusListItem = useCallback((_id: string) => {
    hideStatusListModal();
  }, [hideStatusListModal]);
  const onSelectListingAction = useCallback(
    (id: string) => {
      if (id === 'promotions') {
        hideListingActionsModal();
        showActivePromotionsModal();
        return;
      }
      if (id === 'deactivate') {
        hideListingActionsModal();
        showDeactivateModal();
        return;
      }
      hideListingActionsModal();
    },
    [hideListingActionsModal, showActivePromotionsModal, showDeactivateModal],
  );
  const onConfirmDeactivate = useCallback(() => {
    hideDeactivateModal();
  }, [hideDeactivateModal]);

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
      onPressHeaderStatus,
      sortingModalVisible,
      onCloseSortingModal: hideSortingModal,
      onSelectSorting,
      searchModalVisible,
      onCloseSearchModal,
      searchModalItems,
      searchModalLoading,
      searchModalErrorText,
      searchModalHasMore,
      searchModalQuery: searchQuery,
      onSearchModalQueryChange,
      onSearchModalLoadMore,
      onSearchModalRetry,
      onSearchModalSelect,
      activePromotionsModalVisible,
      onCloseActivePromotionsModal: hideActivePromotionsModal,
      activePromotionsItems,
      listingActionsModalVisible,
      onCloseListingActionsModal: hideListingActionsModal,
      onSelectListingAction,
      listingActionItems,
      deactivateModalVisible,
      onConfirmDeactivate,
      onCloseDeactivateModal: hideDeactivateModal,
      statusListModalVisible,
      onCloseStatusListModal: hideStatusListModal,
      onSelectStatusListItem,
      statusListItems,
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
    onPressHeaderStatus,
    onPressMore,
    onPressSearch,
    onSearchModalLoadMore,
    onSearchModalQueryChange,
    onSearchModalRetry,
    onSearchModalSelect,
    onSelectSorting,
    activePromotionsItems,
    activePromotionsModalVisible,
    deactivateModalVisible,
    hideActivePromotionsModal,
    hideDeactivateModal,
    hideListingActionsModal,
    hideStatusListModal,
    listingActionItems,
    listingActionsModalVisible,
    onConfirmDeactivate,
    onCloseSearchModal,
    onSelectListingAction,
    onSelectStatusListItem,
    searchModalErrorText,
    searchModalHasMore,
    searchModalItems,
    searchModalLoading,
    searchModalVisible,
    searchQuery,
    hideSortingModal,
    statusListItems,
    statusListModalVisible,
    sortingModalVisible,
    screenBg,
  ]);

  return (
    <AdvertisementScreenView {...viewProps} />
  );
}

export default memo(AdvertisementScreenInner);
