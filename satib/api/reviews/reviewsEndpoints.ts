export function getReviewsBySellerPath(sellerId: string): string {
  return `/reviews/by-seller/${encodeURIComponent(sellerId)}`;
}

export function getReviewsByAdPath(adId: string): string {
  return `/reviews/by-ad/${encodeURIComponent(adId)}`;
}

export function getReviewByIdPath(reviewId: string): string {
  return `/reviews/${encodeURIComponent(reviewId)}`;
}

export function getCreateReviewPath(): string {
  return '/reviews';
}

export function getDeleteReviewPath(reviewId: string): string {
  return `/reviews/${encodeURIComponent(reviewId)}`;
}

export function getCreateSellerReplyPath(reviewId: string): string {
  return `/reviews/${encodeURIComponent(reviewId)}/reply`;
}

export function getDeleteSellerReplyPath(reviewId: string): string {
  return `/reviews/${encodeURIComponent(reviewId)}/reply`;
}

export function getReportReviewPath(reviewId: string): string {
  return `/reviews/${encodeURIComponent(reviewId)}/report`;
}

export function getListReviewReportsPath(reviewId: string): string {
  return `/reviews/${encodeURIComponent(reviewId)}/reports`;
}

