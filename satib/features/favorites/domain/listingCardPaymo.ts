import type { ImageSourcePropType } from 'react-native';

import type { PaymosItem } from '@/core/datastore/types';

import { normalizeFavoriteAdId } from './favoriteAdId';

/** Карточка ленты (Home / HomeSubcategories) → снимок для `mergePaymos`. */
export type FavoriteListingCardLike = {
  id: string;
  title?: string;
  priceText?: string;
  subtitle?: string;
  image?: ImageSourcePropType | ImageSourcePropType[];
};

function firstImageUri(image: FavoriteListingCardLike['image']): string {
  if (!image) return '';
  const src = Array.isArray(image) ? image[0] : image;
  if (typeof src === 'number') return '';
  if (
    typeof src === 'object' &&
    src !== null &&
    'uri' in src &&
    typeof (src as { uri: string }).uri === 'string'
  ) {
    return (src as { uri: string }).uri.trim();
  }
  return '';
}

export function buildPaymosItemFromListingCard(item: FavoriteListingCardLike): PaymosItem {
  const id = normalizeFavoriteAdId(item.id);
  return {
    id,
    label: (item.title ?? '').trim() || id,
    meta: {
      priceText: (item.priceText ?? '').trim(),
      imageUri: firstImageUri(item.image),
      location: (item.subtitle ?? '').trim(),
    },
  };
}
