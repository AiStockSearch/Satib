import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';
import { favoritesApi, FAVORITES_LIST_QUERY_KEY } from '@/api/ads';
import { ActionModal, SavedSearchActionsSheet } from '@/components/Modal';
import { APP_ROUTER } from '@/constants/ROUTER';
import { FAVORITES_DEFAULT_IMAGE_URI } from '@/constants/favorites';
import { reconcilePinnedFavoritesWithServer } from '@/core/favorites';
import { useFavoriteCommands } from '@/features/favorites';
import { useAppCore, useEventBusListener } from '@/core/react/AppCoreProvider';
import { useFamous } from '@/core/react/contexts/FamousContext';
import { useSearch } from '@/core/react/contexts/SearchContext';
import { useAuth } from '@/navigation/auth/AuthContext';
import type { AppStackParamList } from '@/navigation/types';
import { buildDetailsParamsFromCard } from '@/navigation/addons/buildDetailsParams';
import { activateSavedSearchQuery } from '@/utils/activateSavedSearchQuery';
import { getSavedSearchQueryKey } from '@/utils/savedSearchQueries';

import { FavoritesView } from './Favorites.screen';
import type {
  FavoriteCardVM,
  FavoritesTabKey,
  FavoritesViewModel,
  SavedSearchVM,
} from './Favorites.types';
import { mapFavoriteAdDtoToCard } from './domain/mapFavoriteAdDtoToCard';
import { mapPaymosToFavorite } from './domain/favoritesMapping';
import { parseSavedSearch } from './domain/savedSearchParsing';

type SavedSearchConfirmState =
  | { kind: 'none' }
  | { kind: 'remove'; queryKey: string }
  | { kind: 'clearAll' };

export function FavoritesScreen() {
  const { i18n } = useLingui();
  const { isSignedIn } = useAuth();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { dataStore } = useAppCore();
  const queryClient = useQueryClient();
  const { togglePinnedWithRemoteSync } = useFavoriteCommands();
  const { state: famousState } = useFamous();
  const pinnedIdsRef = useRef(famousState.pinnedPaymosIds);
  pinnedIdsRef.current = famousState.pinnedPaymosIds;
  const { searchQueries, actions: searchActions } = useSearch();
  const [activeTab, setActiveTab] = useState<FavoritesTabKey>('favorites');
  const [savedSearchConfirm, setSavedSearchConfirm] = useState<SavedSearchConfirmState>({ kind: 'none' });
  const [savedSearchSheetKey, setSavedSearchSheetKey] = useState<string | null>(null);

  const favoriteSyncErrorTitle = useMemo(() => i18n._(t`Ошибка`), [i18n, i18n.locale]);
  const favoriteSyncErrorMessage = useMemo(
    () => i18n._(t`Не удалось обновить избранное. Попробуйте ещё раз.`),
    [i18n, i18n.locale]
  );

  useEventBusListener(
    'favorites:remote_sync_failed',
    useCallback(() => {
      if (!navigation.isFocused()) return;
      Alert.alert(favoriteSyncErrorTitle, favoriteSyncErrorMessage);
    }, [favoriteSyncErrorMessage, favoriteSyncErrorTitle, navigation])
  );

  const favoritesListQuery = useQuery({
    queryKey: FAVORITES_LIST_QUERY_KEY,
    queryFn: () => favoritesApi.listFavorites(),
    enabled: isSignedIn,
  });
  const { refetch: refetchFavoritesList, isRefetching: isFavoritesListRefetching } = favoritesListQuery;

  useFocusEffect(
    useCallback(() => {
      if (isSignedIn) {
        void refetchFavoritesList();
      }
      const ids = pinnedIdsRef.current;
      if (!ids.length) return;
      void reconcilePinnedFavoritesWithServer({ dataStore, queryClient, adIds: ids });
    }, [dataStore, isSignedIn, queryClient, refetchFavoritesList])
  );

  const onRefreshFavorites = useCallback(() => {
    void refetchFavoritesList();
  }, [refetchFavoritesList]);

  const onSelectTab = useCallback((key: FavoritesTabKey) => setActiveTab(key), []);
  const onToggleLike = useCallback(
    (id: string) => {
      const tid = id.trim();
      if (!tid.length) return;
      togglePinnedWithRemoteSync(tid);
    },
    [togglePinnedWithRemoteSync]
  );

  const favoritesFallbackTitle = useMemo(() => i18n._(t`Объявление`), [i18n, i18n.locale]);

  const favorites = useMemo<FavoriteCardVM[]>(() => {
    const pinned = new Set(famousState.pinnedPaymosIds);
    const serverDtos = favoritesListQuery.data ?? [];
    const paymosById = new Map(famousState.paymos.map((item) => [String(item.id), item]));
    /** Список API может отставать от локального pin; показываем только то, что ещё в pinned (оптимистичное снятие ♡). */
    const serverIds = new Set(serverDtos.map((dto) => String(dto.id)));
    const serverRows = serverDtos
      .filter((dto) => pinned.has(String(dto.id)))
      .map((dto) => {
        const serverCard = mapFavoriteAdDtoToCard({ dto, fallbackTitle: favoritesFallbackTitle });
        const paymo = paymosById.get(String(dto.id));
        if (!paymo || serverCard.subtitle.trim().length > 0) return serverCard;

        const localCard = mapPaymosToFavorite({
          item: paymo,
          isLiked: true,
          defaultImageUri: FAVORITES_DEFAULT_IMAGE_URI,
          fallbackTitle: favoritesFallbackTitle,
        });
        return {
          ...serverCard,
          subtitle: localCard.subtitle,
        };
      });
    const tail = famousState.paymos
      .filter((item) => pinned.has(item.id) && !serverIds.has(item.id))
      .map((item) =>
        mapPaymosToFavorite({
          item,
          isLiked: true,
          defaultImageUri: FAVORITES_DEFAULT_IMAGE_URI,
          fallbackTitle: favoritesFallbackTitle,
        })
      );
    return [...serverRows, ...tail];
  }, [
    favoritesFallbackTitle,
    famousState.paymos,
    famousState.pinnedPaymosIds,
    favoritesListQuery.data,
  ]);

  const onPressFavoriteItem = useCallback(
    (id: string) => {
      const item = favorites.find((x) => x.id === id);
      if (!item) return;
      navigation.navigate(
        APP_ROUTER.Details,
        buildDetailsParamsFromCard({
          itemId: id,
          title: item.title,
          price: { priceText: item.priceText },
          locationSnapshot: item.locationSnapshot,
        })
      );
    },
    [favorites, navigation]
  );

  const onRemoveSavedSearch = useCallback(
    (queryKey: string) => {
      const found = searchQueries.find((query) => getSavedSearchQueryKey(query) === queryKey);
      if (!found) return;
      setSavedSearchConfirm({ kind: 'remove', queryKey });
    },
    [searchQueries]
  );

  const onPressSavedSearch = useCallback((queryKey: string) => {
    setSavedSearchSheetKey(queryKey);
  }, []);

  const closeSavedSearchSheet = useCallback(() => {
    setSavedSearchSheetKey(null);
  }, []);

  const onSavedSearchSheetEdit = useCallback(() => {
    if (!savedSearchSheetKey) return;
    const key = savedSearchSheetKey;
    setSavedSearchSheetKey(null);
    navigation.navigate(APP_ROUTER.Home, {
      screen: APP_ROUTER.CategoryFilters,
      params: { focusSavedSearchKey: key },
    });
  }, [navigation, savedSearchSheetKey]);

  const onSavedSearchSheetApply = useCallback(() => {
    if (!savedSearchSheetKey) return;
    const found = searchQueries.find((q) => getSavedSearchQueryKey(q) === savedSearchSheetKey);
    if (!found) {
      setSavedSearchSheetKey(null);
      return;
    }
    setSavedSearchSheetKey(null);
    activateSavedSearchQuery(found, searchActions);
    navigation.navigate(APP_ROUTER.Home, { screen: APP_ROUTER.HomeFeed });
  }, [navigation, savedSearchSheetKey, searchActions, searchQueries]);

  const onClearSavedSearches = useCallback(() => {
    if (searchQueries.length === 0) return;
    setSavedSearchConfirm({ kind: 'clearAll' });
  }, [searchQueries]);

  const onSavedSearchConfirmPrimary = useCallback(() => {
    if (savedSearchConfirm.kind === 'remove') {
      const found = searchQueries.find((q) => getSavedSearchQueryKey(q) === savedSearchConfirm.queryKey);
      if (found) searchActions.removeSearchQuery(found);
    } else if (savedSearchConfirm.kind === 'clearAll') {
      searchActions.clearSearchQueries();
    }
    setSavedSearchConfirm({ kind: 'none' });
  }, [savedSearchConfirm, searchActions, searchQueries]);

  const onSavedSearchConfirmDismiss = useCallback(() => {
    setSavedSearchConfirm({ kind: 'none' });
  }, []);

  const cancelLabel = useMemo(() => i18n._(t`Отмена`), [i18n, i18n.locale]);

  const confirmModalVisible = savedSearchConfirm.kind !== 'none';
  const confirmModalTitle =
    savedSearchConfirm.kind === 'remove'
      ? i18n._(t`Удалить сохранённый поиск?`)
      : savedSearchConfirm.kind === 'clearAll'
        ? i18n._(t`Очистить все сохранённые поиски?`)
        : '';
  const confirmModalDescription =
    savedSearchConfirm.kind === 'remove'
      ? i18n._(t`Этот поисковый запрос будет удалён из списка.`)
      : savedSearchConfirm.kind === 'clearAll'
        ? i18n._(t`Все сохранённые поиски будут удалены.`)
        : '';
  const confirmModalPrimaryLabel =
    savedSearchConfirm.kind === 'remove'
      ? i18n._(t`Удалить`)
      : savedSearchConfirm.kind === 'clearAll'
        ? i18n._(t`Очистить`)
        : '';
  const confirmModalTestIdPrefix =
    savedSearchConfirm.kind === 'remove'
      ? 'favorites-saved-search-remove'
      : 'favorites-saved-search-clear-all';

  const savedSearchFallbacks = useMemo(
    () => ({
      categoryPath: i18n._(t`Категория не указана`),
      sortLabel: i18n._(t`Сортировка не указана`),
    }),
    [i18n, i18n.locale]
  );

  const savedSearches = useMemo<SavedSearchVM[]>(
    () =>
      searchQueries.map((rawQuery, index) => {
        const rawQueryString = typeof rawQuery === 'string' ? rawQuery : JSON.stringify(rawQuery);
        const parsed = parseSavedSearch(rawQueryString, savedSearchFallbacks);
        return {
          id: `${rawQueryString}-${index}`,
          sourceQuery: getSavedSearchQueryKey(rawQuery),
          query: parsed.query,
          categoryLabel: i18n._(t`Категория:`),
          categoryPath: parsed.categoryPath,
          sortByLabel: i18n._(t`Сортировать по`),
          sortLabel: parsed.sortLabel,
          resultBadgeText: i18n._(t`Новые объявления не найдены`),
          resultBadgeTone: 'muted',
          emailNotifyLabel: i18n._(t`Сообщать о новых объявлениях по email`),
          emailEnabled: parsed.emailEnabled,
        };
      }),
    [i18n, i18n.locale, savedSearchFallbacks, searchQueries]
  );

  const vm = useMemo<FavoritesViewModel>(() => {
    const tabs = [
      { key: 'favorites' as const, label: i18n._(t`Избранное`), count: favorites.length },
      {
        key: 'savedSearches' as const,
        label: i18n._(t`Сохраненные поиски`),
        count: savedSearches.length,
      },
    ];

    return {
      headerTitle: i18n._(t`Избранное`),
      tabs,
      activeTab,
      favoriteItems: favorites,
      savedSearchItems: savedSearches,
      clearFiltersLabel: i18n._(t`Очистить параметры поиска`),
      emptyFavoritesTitle: i18n._(t`У вас пока нет избранных`),
      emptyFavoritesSubtitle: i18n._(
        t`Нажмите ♡ на объявлении, которое вас заинтересовало, и мы сохраним его здесь`
      ),
      emptySavedSearchesTitle: i18n._(t`У вас пока нет сохранённых поисков`),
      emptySavedSearchesSubtitle: i18n._(
        t`Сохраните поиск, чтобы быстро возвращаться к параметрам и получать обновления`
      ),
    };
  }, [activeTab, favorites, i18n, i18n.locale, savedSearches]);

  const savedSearchSheetItem = useMemo(() => {
    if (!savedSearchSheetKey) return null;
    return savedSearches.find((x) => x.sourceQuery === savedSearchSheetKey) ?? null;
  }, [savedSearchSheetKey, savedSearches]);

  const savedSearchSheetTitle = savedSearchSheetItem?.query ?? i18n._(t`Сохранённый поиск`);
  const savedSearchSheetDescription = savedSearchSheetItem
    ? `${savedSearchSheetItem.categoryPath} · ${savedSearchSheetItem.sortLabel}`
    : undefined;

  return (
    <>
      <FavoritesView
        vm={vm}
        onSelectTab={onSelectTab}
        onToggleLike={onToggleLike}
        onPressFavoriteItem={onPressFavoriteItem}
        onRemoveSavedSearch={onRemoveSavedSearch}
        onClearSavedSearches={onClearSavedSearches}
        onPressSavedSearch={onPressSavedSearch}
        onRefreshFavorites={onRefreshFavorites}
        refreshingFavorites={isFavoritesListRefetching}
      />
      <SavedSearchActionsSheet
        visible={savedSearchSheetKey != null}
        title={savedSearchSheetTitle}
        description={savedSearchSheetDescription}
        applyLabel={i18n._(t`Применить`)}
        editLabel={i18n._(t`Редактировать`)}
        onApply={onSavedSearchSheetApply}
        onEdit={onSavedSearchSheetEdit}
        onClose={closeSavedSearchSheet}
      />
      <ActionModal
        visible={confirmModalVisible}
        title={confirmModalTitle}
        description={confirmModalDescription}
        primaryLabel={confirmModalPrimaryLabel}
        secondaryLabel={cancelLabel}
        onPrimaryPress={onSavedSearchConfirmPrimary}
        onSecondaryPress={onSavedSearchConfirmDismiss}
        testIDPrefix={confirmModalTestIdPrefix}
      />
    </>
  );
}
