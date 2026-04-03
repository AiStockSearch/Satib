import { useInfiniteQuery } from '@tanstack/react-query';

import { reviewsApi } from '@/api/reviews';

export const REVIEWS_PAGE_SIZE = 20;

type Page = Awaited<ReturnType<typeof reviewsApi.listReviewsBySeller>>;

function nextCursorFromLastPage(last: Page): string | undefined {
  if (!last.meta.hasMore) return undefined;
  const c = last.meta.nextCursor;
  return typeof c === 'string' && c.length > 0 ? c : undefined;
}

/** Отзывы о продавце (покупатели пишут вам). */
export function useIncomingReviewsInfinite(sellerId: string, enabled: boolean) {
  return useInfiniteQuery({
    queryKey: ['reviews', 'bySeller', sellerId, 'paged'] as const,
    initialPageParam: undefined as string | undefined,
    queryFn: async ({ pageParam }) =>
      reviewsApi.listReviewsBySeller(sellerId, {
        limit: REVIEWS_PAGE_SIZE,
        sort: 'newest',
        cursor: pageParam,
      }),
    getNextPageParam: (lastPage) => nextCursorFromLastPage(lastPage),
    enabled: enabled && sellerId.length > 0,
    retry: 1,
  });
}

/** Отзывы, которые вы оставили продавцам. */
export function useOutgoingReviewsInfinite(buyerId: string, enabled: boolean) {
  return useInfiniteQuery({
    queryKey: ['reviews', 'byBuyer', buyerId, 'paged'] as const,
    initialPageParam: undefined as string | undefined,
    queryFn: async ({ pageParam }) =>
      reviewsApi.listReviewsByBuyer(buyerId, {
        limit: REVIEWS_PAGE_SIZE,
        sort: 'newest',
        cursor: pageParam,
      }),
    getNextPageParam: (lastPage) => nextCursorFromLastPage(lastPage),
    enabled: enabled && buyerId.length > 0,
    retry: 1,
  });
}

export function flattenReviewPages(pages: Page[] | undefined): Page['items'] {
  if (!pages?.length) return [];
  return pages.flatMap((p) => p.items);
}
