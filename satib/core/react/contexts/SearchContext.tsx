import React, { createContext, useMemo } from 'react';
import type { FamousSearchQuery } from '@/core/datastore/types';
import {
  famousAddSearchQuery,
  famousClearSearchQueries,
  famousRemoveSearchQuery,
} from '@/core/datastore/actions';
import { useAppCore, useDataStoreSelector } from '@/core/react/AppCoreProvider';

type SearchActions = {
  addSearchQuery: (query: FamousSearchQuery) => void;
  removeSearchQuery: (query: FamousSearchQuery) => void;
  clearSearchQueries: () => void;
};

export type SearchContextValue = {
  searchQueries: FamousSearchQuery[];
  actions: SearchActions;
};

export const SearchContext = createContext<SearchContextValue | null>(null);

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const { dataStore } = useAppCore();
  const searchQueries = useDataStoreSelector((s) => s.famous.searchQueries);

  const actions: SearchActions = useMemo(
    () => ({
      addSearchQuery: (query: FamousSearchQuery) => dataStore.dispatch(famousAddSearchQuery(query)),
      removeSearchQuery: (query: FamousSearchQuery) =>
        dataStore.dispatch(famousRemoveSearchQuery(query)),
      clearSearchQueries: () => dataStore.dispatch(famousClearSearchQueries()),
    }),
    [dataStore]
  );

  const value: SearchContextValue = useMemo(
    () => ({
      searchQueries,
      actions,
    }),
    [searchQueries, actions]
  );

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}

export function useSearch(): SearchContextValue {
  const ctx = React.useContext(SearchContext);
  if (!ctx) throw new Error('SearchProvider is missing');
  return ctx;
}
