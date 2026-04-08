import type { ListingSellerModel } from '@/components/Organisms/ListingDetailsContent';
import type { UserMeFullResponseDto } from '@/api/users';

import { mergeListingSellerWithUserProfile } from '../mergeListingSellerWithUserProfile';

const REVIEW_FORMS = {
  zero: 'Нет отзывов',
  one: 'отзыв',
  few: 'отзыва',
  many: 'отзывов',
} as const;

const baseSeller = (): ListingSellerModel => ({
  id: 'seller-1',
  name: 'Из объявления',
  ratingText: '4,0',
  reviewsText: '75 отзывов',
  reviewsUrl: 'https://example.com/r',
  lastSeenText: 'недавно',
  replySpeedText: 'быстро',
  avatarUri: undefined,
});

const minimalUser = (patch: Partial<UserMeFullResponseDto>): UserMeFullResponseDto => ({
  id: 'seller-1',
  phone: '+900',
  role: 'USER',
  lang: 'ru',
  ...patch,
});

describe('mergeListingSellerWithUserProfile', () => {
  it('returns base when user is missing', () => {
    const base = baseSeller();
    expect(mergeListingSellerWithUserProfile(base, undefined, REVIEW_FORMS)).toEqual(base);
  });

  it('replaces name, rating and reviews from user profile', () => {
    const out = mergeListingSellerWithUserProfile(
      baseSeller(),
      minimalUser({
        name: 'Иван',
        surname: 'Петров',
        totalReviews: 12,
        averageRating: '4.75',
      }),
      REVIEW_FORMS
    );
    expect(out.name).toBe('Иван Петров');
    expect(out.ratingText).toBe('4,8');
    expect(out.reviewsText).toBe('12 отзывов');
    expect(out.lastSeenText).toBe('недавно');
    expect(out.replySpeedText).toBe('быстро');
  });

  it('keeps base name when profile has no name parts (does not substitute phone)', () => {
    const out = mergeListingSellerWithUserProfile(
      baseSeller(),
      minimalUser({
        name: null,
        surname: null,
        patronymic: null,
        totalReviews: 1,
        averageRating: '5',
      }),
      REVIEW_FORMS
    );
    expect(out.name).toBe('Из объявления');
  });

  it('uses primary avatar by position', () => {
    const out = mergeListingSellerWithUserProfile(
      baseSeller(),
      minimalUser({
        name: 'A',
        surname: 'B',
        totalReviews: 0,
        averageRating: '0',
        avatars: [
          { url: 'https://cdn/z-second.webp', position: 2 },
          { url: 'https://cdn/z-first.webp', position: 1 },
        ],
      }),
      REVIEW_FORMS
    );
    expect(out.avatarUri).toEqual({ uri: 'https://cdn/z-first.webp' });
  });

  it('falls back to ad rating string when user has reviews but no average', () => {
    const out = mergeListingSellerWithUserProfile(
      baseSeller(),
      minimalUser({
        name: 'X',
        totalReviews: 3,
        averageRating: null,
      }),
      REVIEW_FORMS
    );
    expect(out.ratingText).toBe('4,0');
    expect(out.reviewsText).toBe('3 отзыва');
  });
});

