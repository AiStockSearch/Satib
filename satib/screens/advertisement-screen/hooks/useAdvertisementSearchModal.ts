import { useCallback, useMemo, useRef, useState } from 'react';

import type { SearchItem } from '@/components/Modal/SearchableListModal';
import {
  trackSearchModalClose,
  trackSearchModalLoadMore,
  trackSearchModalOpen,
  trackSearchModalQueryChange,
  trackSearchModalSelect,
} from '@/utils/searchModalAnalytics';

const SEARCH_PAGE_SIZE = 12;
const SEARCH_MODAL_ID = 'advertisement-brand-search';
const BRAND_LABELS = [
  'Apple (iPhone)', 'Xiaomi', 'Redmi', 'Poco', 'Realme', 'Oppo', 'Vivo', 'Huawei', 'Honor', 'Tecno',
  'Infinix', 'Itel', 'Nokia', 'Samsung', 'OnePlus', 'Google Pixel', 'Sony', 'Asus', 'Lenovo', 'Motorola',
];

type UseAdvertisementSearchModalParams = {
  showSearchModal: () => void;
  hideSearchModal: () => void;
};

export function useAdvertisementSearchModal({
  showSearchModal,
  hideSearchModal,
}: UseAdvertisementSearchModalParams) {
  const allBrands = useMemo<SearchItem[]>(
    () => BRAND_LABELS.map((label, idx) => ({ id: `brand-${idx + 1}`, label, keywords: [label.toLowerCase()] })),
    []
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [searchModalItems, setSearchModalItems] = useState<SearchItem[]>([]);
  const [searchModalLoading, setSearchModalLoading] = useState(false);
  const [searchModalErrorText, setSearchModalErrorText] = useState<string | null>(null);
  const [searchModalHasMore, setSearchModalHasMore] = useState(false);
  const activeRequestIdRef = useRef(0);
  const searchRequestTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loadedSearchEndRef = useRef(0);
  const searchModalCloseReasonRef = useRef<'close_button' | 'single_select'>('close_button');

  const filterBrandsByQuery = useCallback(
    (query: string) => allBrands.filter((x) => x.label.toLowerCase().includes(query.trim().toLowerCase())),
    [allBrands]
  );

  const requestSearchPage = useCallback(
    (query: string, mode: 'replace' | 'append') => {
      const requestId = activeRequestIdRef.current + 1;
      activeRequestIdRef.current = requestId;
      setSearchModalLoading(true);
      setSearchModalErrorText(null);

      if (searchRequestTimerRef.current) {
        clearTimeout(searchRequestTimerRef.current);
      }

      searchRequestTimerRef.current = setTimeout(() => {
        if (activeRequestIdRef.current !== requestId) return;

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
    [filterBrandsByQuery]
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
    [requestSearchPage]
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

  const cleanupSearchTimers = useCallback(() => {
    if (searchRequestTimerRef.current) clearTimeout(searchRequestTimerRef.current);
  }, []);

  return {
    searchQuery,
    searchModalItems,
    searchModalLoading,
    searchModalErrorText,
    searchModalHasMore,
    onPressSearch,
    onSearchModalQueryChange,
    onSearchModalLoadMore,
    onSearchModalRetry,
    onSearchModalSelect,
    onCloseSearchModal,
    cleanupSearchTimers,
  };
}
