import type { ListingSellerModel } from '@/components/Organisms/ListingDetailsContent';
import type { UserMeFullResponseDto } from '@/api/users';
import { buildProfileDisplayName, parseAverageRating, pickPrimaryAvatarUrl } from '@/api/users/profileDisplay';

import { formatReviewsCountLabel } from '@/screens/Reviews/utils/formatReviewsCountLabel';

const REVIEW_FORMS = {
  zero: 'Нет отзывов',
  one: 'отзыв',
  few: 'отзыва',
  many: 'отзывов',
} as const;

function ratingLineFromUser(user: UserMeFullResponseDto): string | null {
  const total = user.totalReviews ?? 0;
  if (total <= 0) return '—';
  const r = parseAverageRating(user.averageRating);
  if (!(r > 0)) return null;
  return r.toFixed(1).replace('.', ',');
}

function userHasPublicNameParts(user: UserMeFullResponseDto): boolean {
  return [user.name, user.surname, user.patronymic].some((p) => typeof p === 'string' && p.trim().length > 0);
}

/**
 * Обогащает карточку продавца с экрана объявления данными из User Service (`GET /users/:id`):
 * ФИО, аватар, средний балл и число отзывов. Тексты «был в сети» / скорость ответа остаются из ads-деталки.
 */
export function mergeListingSellerWithUserProfile(
  base: ListingSellerModel,
  user: UserMeFullResponseDto | undefined
): ListingSellerModel {
  if (!user) return base;

  const name = userHasPublicNameParts(user)
    ? buildProfileDisplayName(user).trim() || base.name
    : base.name;

  const avatarUrl = pickPrimaryAvatarUrl(user);
  const avatarUri = avatarUrl != null ? { uri: avatarUrl } : base.avatarUri;

  const totalReviews = user.totalReviews ?? 0;
  const reviewsText = formatReviewsCountLabel(totalReviews, false, REVIEW_FORMS);

  const ratingCandidate = ratingLineFromUser(user);
  const ratingText = ratingCandidate ?? base.ratingText;

  return {
    ...base,
    name,
    avatarUri,
    ratingText,
    reviewsText,
  };
}
