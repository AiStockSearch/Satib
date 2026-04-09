import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useMemo, useState } from 'react';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';
import { ActionModal } from '@/components/Modal/ActionModal';
import { APP_ROUTER } from '@/constants/ROUTER';
import { useFamous } from '@/core/react/contexts/FamousContext';
import { useSearch } from '@/core/react/contexts/SearchContext';
import type { PaymosItem } from '@/core/datastore/types';
import type { AppStackParamList } from '@/navigation/types';
import { buildDetailsParamsFromCard } from '@/navigation/buildDetailsParams';
import { activateSavedSearchQuery } from '@/utils/activateSavedSearchQuery';
import { formatListingPriceCompactText } from '@/utils/formatPrice';
import { getSavedSearchQueryKey } from '@/utils/savedSearchQueries';

import { FavoritesView } from './Favorites.screen';
import { SavedSearchActionsSheet } from './components/SavedSearchActionsSheet';
import type {
  FavoriteCardVM,
  FavoritesTabKey,
  FavoritesViewModel,
  SavedSearchVM,
} from './Favorites.types';

const DEFAULT_IMAGE = 'https://picsum.photos/seed/satib-favorites-default/600/600';

function readString(source: Record<string, unknown>, keys: string[], fallback = ''): string {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return fallback;
}

function readNumber(source: Record<string, unknown>, keys: string[]): number | null {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (typeof value === 'string') {
      const parsed = Number(value.replace(',', '.'));
      if (Number.isFinite(parsed)) return parsed;
    }
  }
  return null;
}

function formatPrice(price: number | null, currency: string | null): string {
  if (price === null) return '';
  const resolvedCurrency = (currency ?? '').trim();
  return formatListingPriceCompactText(price, resolvedCurrency);
}

function toRecord(value: unknown): Record<string, unknown> {
  if (typeof value === 'object' && value !== null) return value as Record<string, unknown>;
  return {};
}

function mapPaymosToFavorite(item: PaymosItem, isLiked: boolean): FavoriteCardVM {
  const record = item as Record<string, unknown>;
  const meta = toRecord(record.meta);

  const price =
    readNumber(meta, ['price', 'priceValue', 'amount']) ?? readNumber(record, ['price']);
  const currency =
    readString(meta, ['currency', 'currencyCode'], '').toLowerCase() === 'uzs'
      ? 'сум'
      : readString(meta, ['currency', 'currencyCode'], '');
  const imageUri = readString(meta, ['image', 'imageUri', 'thumbnail', 'photo'], '');
  const titleFromLabel = typeof record.label === 'string' ? record.label.trim() : '';

  return {
    id: String(item.id),
    imageUri:
      imageUri ||
      readString(record, ['imageUri', 'image', 'photo', 'thumbnail', 'cover'], DEFAULT_IMAGE),
    priceText: readString(meta, ['priceText'], '') || formatPrice(price, currency || null),
    title: titleFromLabel || readString(record, ['title', 'name'], 'Объявление'),
    subtitle:
      readString(meta, ['location', 'city', 'district'], '') ||
      readString(record, ['subtitle', 'location', 'city'], ''),
    isLiked,
  };
}

type ParsedSavedSearch = {
  sourceQuery: string;
  query: string;
  categoryPath: string;
  sortLabel: string;
  emailEnabled: boolean;
};

function parseSavedSearch(rawQuery: string): ParsedSavedSearch {
  const sourceQuery = rawQuery;
  const fallback: ParsedSavedSearch = {
    sourceQuery,
    query: rawQuery,
    categoryPath: 'Долгосрочная аренда квартир / Квартиры / Недвижимость',
    sortLabel: 'Сначала дешевле',
    emailEnabled: true,
  };

  const trimmed = rawQuery.trim();
  if (!trimmed.startsWith('{')) return fallback;

  try {
    const parsed = JSON.parse(trimmed) as Record<string, unknown>;
    return {
      sourceQuery,
      query: readString(parsed, ['query', 'q', 'title'], fallback.query),
      categoryPath: readString(parsed, ['categoryPath', 'category'], fallback.categoryPath),
      sortLabel: readString(parsed, ['sortLabel', 'sortBy', 'sort'], fallback.sortLabel),
      emailEnabled:
        typeof parsed.emailEnabled === 'boolean' ? parsed.emailEnabled : fallback.emailEnabled,
    };
  } catch {
    return fallback;
  }
}

type SavedSearchConfirmState =
  | { kind: 'none' }
  | { kind: 'remove'; queryKey: string }
  | { kind: 'clearAll' };

export function FavoritesScreen() {
  const { i18n } = useLingui();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { state: famousState, actions: famousActions } = useFamous();
  const { searchQueries, actions: searchActions } = useSearch();
  const [activeTab, setActiveTab] = useState<FavoritesTabKey>('favorites');
  const [savedSearchConfirm, setSavedSearchConfirm] = useState<SavedSearchConfirmState>({ kind: 'none' });
  const [savedSearchSheetKey, setSavedSearchSheetKey] = useState<string | null>(null);

  const onSelectTab = useCallback((key: FavoritesTabKey) => setActiveTab(key), []);
  const onToggleLike = useCallback(
    (id: string) => {
      famousActions.togglePinnedPaymosId(id);
    },
    [famousActions]
  );

  const favorites = useMemo<FavoriteCardVM[]>(() => {
    const pinned = new Set(famousState.pinnedPaymosIds);
    return famousState.paymos
      .filter((item) => pinned.has(item.id))
      .map((item) => mapPaymosToFavorite(item, true));
  }, [famousState.paymos, famousState.pinnedPaymosIds]);

  const onPressFavoriteItem = useCallback(
    (id: string) => {
      const item = favorites.find((x) => x.id === id);
      if (!item) return;
      navigation.navigate(
        APP_ROUTER.Details,
        buildDetailsParamsFromCard({ itemId: id, title: item.title, price: { priceText: item.priceText } })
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

  const cancelLabel = useMemo(() => i18n._(t`Отмена`), [i18n]);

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

  const savedSearches = useMemo<SavedSearchVM[]>(
    () =>
      searchQueries.map((rawQuery, index) => {
        const rawQueryString = typeof rawQuery === 'string' ? rawQuery : JSON.stringify(rawQuery);
        const parsed = parseSavedSearch(rawQueryString);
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
    [i18n, searchQueries]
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
  }, [activeTab, favorites, i18n, savedSearches]);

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
