import { useMemo } from 'react';

import type { AdvertisementItemModel } from '@/types/advertisementScreen.types';

import { buildAdvertisementFallbackCatalogItem } from '../advertisementCardStatusSpec';

const TOTAL_ITEMS = 45;

export function useAdvertisementFallbackCatalog(): AdvertisementItemModel[] {
  return useMemo<AdvertisementItemModel[]>(() => {
    const out: AdvertisementItemModel[] = [];
    for (let i = 0; i < TOTAL_ITEMS; i += 1) {
      out.push(buildAdvertisementFallbackCatalogItem(i));
    }
    return out;
  }, []);
}
