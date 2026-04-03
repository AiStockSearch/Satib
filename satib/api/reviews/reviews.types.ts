/** DTO под `reviews-backend.openapi.json` (фрагмент Reviews Service). */

export type ReviewPhotoDto = {
  position: number;
  url: string;
};

export type UserShortDto = {
  id: string;
  name: string | null;
  surname: string | null;
  rating: number | null;
};

export type UserBlockShortDto = {
  user: UserShortDto | null;
  avatarUrl: string | null;
};

export type AdBlockShortDto = {
  id: string;
  title: string | null;
  price: number | null;
  adPhotoUrl: string | null;
};

export type SellerBriefDto = {
  id: string;
  name: string;
  avatarUrl: string | null;
};

export type ReviewReplyPublicDto = {
  id: string;
  text: string;
  createdAt: string;
  seller: SellerBriefDto;
};

/** Публичная карточка отзыва (список по продавцу / объявлению, GET one). */
export type ReviewPublicDto = {
  id: string;
  adId: string;
  sellerId: string;
  buyerId: string;
  rating: number;
  comment: string | null;
  photos: ReviewPhotoDto[];
  userBlockShort: UserBlockShortDto | null;
  adBlockShort: AdBlockShortDto;
  hasReply: boolean;
  isReported: boolean;
  createdAt: string;
  updatedAt: string;
  reply: ReviewReplyPublicDto | null;
};

export type ReviewsPageMeta = {
  limit: number;
  hasMore: boolean;
  nextCursor?: string | null;
};

export type CursorPaginatedReviewsResponseDto = {
  items: ReviewPublicDto[];
  meta: ReviewsPageMeta;
};

export type CreateReviewDto = {
  adId: string;
  rating: number;
  comment: string;
};

/** Ответ POST /reviews (создание). */
export type ReviewDto = {
  id: string;
  adId: string;
  sellerId: string;
  buyerId: string;
  rating: number;
  comment?: string | null;
  status: string;
  photos?: string[];
  createdAt: string;
  updatedAt: string;
};

export type ReviewReplyDto = {
  id: string;
  text: string;
  createdAt: string;
};

export type ReviewReportDto = {
  id: string;
  reviewId: string;
  reporterId: string;
  reason: string;
  status: string;
  createdAt: string;
};

export type ReviewReportsListDto = {
  items: ReviewReportDto[];
};

export type ListReviewsQuery = {
  limit?: number;
  cursor?: string;
  sort?: 'newest' | 'oldest';
  rating?: number;
  withPhoto?: boolean;
};

export type CreateReviewReplyBody = {
  text: string;
};

/** Тело POST /reviews/:reviewId/report — OpenAPI: только `reason` (string, minLength 1). */
export type CreateReviewReportBody = {
  reason: string;
};
