import type { PaymosItem } from '@/core/datastore/types';

import { normalizeFavoriteAdId } from './favoriteAdId';

/** Снимок карточки Details для `mergePaymos` (hybrid favorite). */
export type HybridFavoritePaymoSnapshot = {
  title: string;
  priceText: string;
  imageUri?: string;
  locationLine?: string;
};

export function buildPaymosItemFromHybridSnapshot(
  adId: string,
  snap: HybridFavoritePaymoSnapshot
): PaymosItem {
  const id = normalizeFavoriteAdId(adId);
  const label = snap.title.trim() || id;
  return {
    id,
    label,
    meta: {
      priceText: snap.priceText,
      imageUri: snap.imageUri ?? '',
      location: snap.locationLine ?? '',
    },
  };
}
