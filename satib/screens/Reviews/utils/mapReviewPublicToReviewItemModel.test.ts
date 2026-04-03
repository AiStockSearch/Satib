import type { ReviewPublicDto } from '@/api/reviews';

import {
  computeRatingDistributionFromReviews,
  formatAverageRatingFromReviews,
  mapBuyerWrittenReviewToItemModel,
  mapReviewPublicToReviewItemModel,
} from './mapReviewPublicToReviewItemModel';

const baseDto = (over: Partial<ReviewPublicDto> = {}): ReviewPublicDto => ({
  id: 'rev-1',
  adId: 'ad-1',
  sellerId: 's-1',
  buyerId: 'b-1',
  rating: 5,
  comment: 'ok',
  photos: [],
  userBlockShort: {
    user: { id: 'b-1', name: 'Иван', surname: 'Петров', rating: 4.5 },
    avatarUrl: null,
  },
  adBlockShort: { id: 'ad-1', title: 'Телефон', price: 100, adPhotoUrl: null },
  hasReply: false,
  isReported: false,
  createdAt: '2024-05-24T10:00:00.000Z',
  updatedAt: '2024-05-24T10:00:00.000Z',
  reply: null,
  ...over,
});

describe('mapReviewPublicToReviewItemModel', () => {
  it('maps author and product', () => {
    const vm = mapReviewPublicToReviewItemModel(baseDto(), 'Аноним');
    expect(vm.authorName).toBe('Иван П.');
    expect(vm.productText).toBe('Телефон');
    expect(vm.rating).toBe(5);
    expect(vm.listKind).toBe('incoming');
  });

  it('mapBuyerWrittenReviewToItemModel sets you label', () => {
    const vm = mapBuyerWrittenReviewToItemModel(baseDto(), 'Аноним', 'Вы');
    expect(vm.authorName).toBe('Вы');
    expect(vm.listKind).toBe('outgoing');
  });

  it('computeRatingDistributionFromReviews', () => {
    const dist = computeRatingDistributionFromReviews([{ rating: 5 }, { rating: 5 }, { rating: 4 }]);
    expect(dist.find((x) => x.stars === 5)?.percent).toBe(67);
    expect(dist.find((x) => x.stars === 4)?.percent).toBe(33);
  });

  it('formatAverageRatingFromReviews', () => {
    expect(formatAverageRatingFromReviews([{ rating: 4 }, { rating: 6 }])).toBe('5.0');
  });
});
