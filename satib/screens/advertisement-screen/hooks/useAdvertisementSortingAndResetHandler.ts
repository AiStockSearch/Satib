import { useCallback } from 'react';

import type { AdvertisementSortKey } from '@/types/advertisementScreen.types';

import type { MyAdsStatusFilterId } from './myAds/advertisementMyAdsMapping';

const SORTING_OPTION_TO_KEY: Record<string, AdvertisementSortKey> = {
  new: 'new',
  old: 'old',
  'with-photo': 'with-photo',
  positive: 'positive',
  negative: 'negative',
};

const RESET_SORT_KEY: AdvertisementSortKey = 'default';

type Params = {
  setSelectedSortKey: (k: AdvertisementSortKey) => void;
  setTitleSearchValue: (v: string) => void;
  setSelectedStatusId: (id: MyAdsStatusFilterId) => void;
  setTitleSearchModalVisible: (v: boolean) => void;
  setSortModalVisible: (v: boolean) => void;
  reload: () => void;
};

export function useAdvertisementSortingAndResetHandler(params: Params) {
  const {
    setSelectedSortKey,
    setTitleSearchValue,
    setSelectedStatusId,
    setTitleSearchModalVisible,
    setSortModalVisible,
    reload,
  } = params;

  return useCallback(
    (id: string) => {
      if (id === 'reset') {
        setSelectedSortKey(RESET_SORT_KEY);
        setTitleSearchValue('');
        setSelectedStatusId('active');
        setTitleSearchModalVisible(false);
        setSortModalVisible(false);
        reload();
        return;
      }
      const next = SORTING_OPTION_TO_KEY[id];
      if (!next) return;
      setSelectedSortKey(next);
      setSortModalVisible(false);
    },
    [
      reload,
      setSelectedSortKey,
      setSelectedStatusId,
      setSortModalVisible,
      setTitleSearchModalVisible,
      setTitleSearchValue,
    ],
  );
}
