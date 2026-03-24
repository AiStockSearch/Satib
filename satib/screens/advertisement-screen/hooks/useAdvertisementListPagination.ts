import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import type { ScrollPaginatedFlatListHandle } from '@/wrapper/ScrollPaginatedFlatList';
import type { AdvertisementItemModel, AdvertisementSortKey } from '@/types/advertisementScreen.types';
import { sortAdvertisements } from '../Advertisement.sorting.utils';

const PAGE_SIZE = 10;
const LOAD_MORE_DELAY_MS = 400;

type UseAdvertisementListPaginationParams = {
  fullCatalog: AdvertisementItemModel[];
  selectedSortKey: AdvertisementSortKey;
};

export function useAdvertisementListPagination({
  fullCatalog,
  selectedSortKey,
}: UseAdvertisementListPaginationParams) {
  const sortedCatalog = useMemo(
    () => sortAdvertisements(fullCatalog, selectedSortKey),
    [fullCatalog, selectedSortKey]
  );
  const items = useMemo(() => sortedCatalog.slice(0, PAGE_SIZE), [sortedCatalog]);
  const listRef = useRef<ScrollPaginatedFlatListHandle<AdvertisementItemModel>>(null);
  const loadedEndRef = useRef(PAGE_SIZE);
  const listLoadTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [listHasMore, setListHasMore] = useState(sortedCatalog.length > PAGE_SIZE);

  const onListLoadMore = useCallback(() => {
    const end = loadedEndRef.current;
    if (end >= sortedCatalog.length) {
      listRef.current?.cancelLoadMore();
      setListHasMore(false);
      return;
    }

    if (listLoadTimerRef.current) {
      clearTimeout(listLoadTimerRef.current);
    }

    listLoadTimerRef.current = setTimeout(() => {
      const next = Math.min(end + PAGE_SIZE, sortedCatalog.length);
      const slice = sortedCatalog.slice(end, next);
      loadedEndRef.current = next;
      if (next >= sortedCatalog.length) {
        setListHasMore(false);
      }
      listRef.current?.appendItems(slice);
    }, LOAD_MORE_DELAY_MS);
  }, [sortedCatalog]);

  useEffect(() => {
    loadedEndRef.current = PAGE_SIZE;
    setListHasMore(sortedCatalog.length > PAGE_SIZE);
  }, [sortedCatalog.length]);

  useEffect(
    () => () => {
      if (listLoadTimerRef.current) clearTimeout(listLoadTimerRef.current);
    },
    []
  );

  return {
    items,
    listRef,
    listHasMore,
    onListLoadMore,
  };
}
