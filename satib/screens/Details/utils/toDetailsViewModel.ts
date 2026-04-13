import type { AdDetailsResponseDto } from '@/api/ads';
import { formatListingPriceText } from '@/utils/formatPrice';

import type { DetailsViewModel } from '../Details.types';

export function toDetailsViewModel(dto: AdDetailsResponseDto): DetailsViewModel {
  const { similarItems: _similarFromDto, images: _imagesFromDto, ...dtoRest } = dto;
  return {
    ...dtoRest,
    priceText: formatListingPriceText(dto.priceText ?? ''),
    locationTitle: typeof dto.locationTitle === 'string' ? dto.locationTitle : '',
    locationSubtitle: typeof dto.locationSubtitle === 'string' ? dto.locationSubtitle : '',
    statusTags: Array.isArray(dto.statusTags) ? dto.statusTags : [],
    characteristics: dto.characteristics ?? [],
    quickQuestions: dto.quickQuestions ?? [],
    seller: {
      id: dto.seller.id,
      name: dto.seller.name,
      avatarUri: dto.seller.avatarUrl ? { uri: dto.seller.avatarUrl } : undefined,
      ratingText: dto.seller.ratingText,
      reviewsText: dto.seller.reviewsText,
      reviewsUrl: dto.seller.reviewsUrl ?? undefined,
      lastSeenText: dto.seller.lastSeenText,
      replySpeedText: dto.seller.replySpeedText,
    },
    images: (dto.images ?? []).map((x) => ({ id: x.id, uri: x.uri })),
    similarItems: (dto.similarItems ?? []).map((item) => ({
      ...item,
      priceText: formatListingPriceText(item.priceText ?? ''),
      isFavorite: false,
    })),
  };
}

export function emptyDetailsFallback(itemId: string, title: string | undefined): DetailsViewModel {
  return {
    id: itemId,
    title: title ?? '',
    priceText: '—',
    statusTags: [],
    locationTitle: '',
    locationSubtitle: '',
    latitude: 0,
    longitude: 0,
    description: '',
    characteristics: [],
    seller: {
      id: '',
      avatarUri: undefined,
      name: '',
      ratingText: '',
      reviewsText: '',
      reviewsUrl: undefined,
      lastSeenText: '',
      replySpeedText: '',
    },
    quickQuestions: [],
    listingMeta: { listingNumber: '', publishedAt: '', views: 0 },
    similarItems: [],
    images: [],
  };
}
