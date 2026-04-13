import type { FavoriteAdDto } from '@/api/ads/favoritesApi';
import { FAVORITES_DEFAULT_IMAGE_URI } from '@/constants/favorites';
import { formatListingPriceCompactText } from '@/utils/formatPrice';

import type { FavoriteCardVM } from '../Favorites.types';

export type MapFavoriteAdDtoToCardParams = {
  dto: FavoriteAdDto;
  fallbackTitle: string;
};

export function mapFavoriteAdDtoToCard({ dto, fallbackTitle }: MapFavoriteAdDtoToCardParams): FavoriteCardVM {
  const firstPhoto =
    Array.isArray(dto.photos) && dto.photos.length > 0
      ? String((dto.photos[0] as { url?: string | null })?.url ?? '')
      : '';
  const imageUri = (dto.previewUrl && String(dto.previewUrl)) || firstPhoto || FAVORITES_DEFAULT_IMAGE_URI;
  const priceText =
    typeof dto.price === 'number' && Number.isFinite(dto.price)
      ? formatListingPriceCompactText(dto.price, '')
      : '';
  const title = (dto.title && String(dto.title).trim()) || fallbackTitle;
  const subtitle = (dto.region && String(dto.region)) || '';
  return {
    id: String(dto.id),
    imageUri,
    priceText,
    title,
    subtitle,
    isLiked: true,
  };
}
