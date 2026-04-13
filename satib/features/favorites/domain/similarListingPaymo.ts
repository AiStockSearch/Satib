import type { PaymosItem } from '@/core/datastore/types';

import { normalizeFavoriteAdId } from './favoriteAdId';

/** Поля похожего объявления на Details, достаточные для `mergePaymos`. */
export type SimilarListingPaymoInput = {
  id: string;
  title: string;
  priceText: string;
  locationText: string;
  imageUri: string;
};

export function buildPaymosItemFromSimilarListingRow(row: SimilarListingPaymoInput): PaymosItem {
  const id = normalizeFavoriteAdId(row.id);
  return {
    id,
    label: row.title.trim() || id,
    meta: {
      priceText: row.priceText,
      imageUri: row.imageUri,
      location: row.locationText,
    },
  };
}
