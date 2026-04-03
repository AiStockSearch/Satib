import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import {
  getCreateReviewPath,
  getCreateSellerReplyPath,
  getDeleteReviewPath,
  getDeleteSellerReplyPath,
  getListReviewReportsPath,
  getReportReviewPath,
  getReviewByIdPath,
  getReviewsByAdPath,
  getReviewsByBuyerPath,
  getReviewsBySellerPath,
} from '@/api/reviews/reviewsEndpoints';
import { ConsoleLogger, redactFields } from '@/core/logger';

import type {
  CreateReviewDto,
  CreateReviewReportBody,
  CreateReviewReplyBody,
  CursorPaginatedReviewsResponseDto,
  ListReviewsQuery,
  ReviewDto,
  ReviewPublicDto,
  ReviewReportDto,
  ReviewReportsListDto,
  ReviewReplyDto,
} from './reviews.types';

type ReviewsApiDeps = {
  baseUrl?: string | null;
};

function compactQuery(q: ListReviewsQuery | undefined): Record<string, string | number | boolean> | undefined {
  if (!q) return undefined;
  const out: Record<string, string | number | boolean> = {};
  if (q.limit !== undefined) out.limit = q.limit;
  if (q.cursor !== undefined && q.cursor.length > 0) out.cursor = q.cursor;
  if (q.sort !== undefined) out.sort = q.sort;
  if (q.rating !== undefined) out.rating = q.rating;
  if (q.withPhoto !== undefined) out.withPhoto = q.withPhoto;
  return Object.keys(out).length > 0 ? out : undefined;
}

export function createReviewsApi(deps: ReviewsApiDeps = {}) {
  const http = createAuthenticatedAxiosClient({ baseUrl: deps.baseUrl });
  const logger = new ConsoleLogger({ debugEnabled: false, prefix: '[reviewsApi]' });
  const shouldLog = process.env.NODE_ENV !== 'test';

  /** GET /reviews/by-seller/:sellerId — отзывы о продавце (курсорная пагинация). */
  async function listReviewsBySeller(sellerId: string, query?: ListReviewsQuery): Promise<CursorPaginatedReviewsResponseDto> {
    if (shouldLog) {
      logger.info('reviews.bySeller.request', redactFields({ sellerId, ...query }));
    }
    const resp = await http.get<CursorPaginatedReviewsResponseDto>(getReviewsBySellerPath(sellerId), {
      params: compactQuery(query),
    });
    if (shouldLog) {
      logger.info('reviews.bySeller.response', redactFields({ sellerId, status: resp.status, count: resp.data?.items?.length }));
    }
    return resp.data;
  }

  /** GET /reviews/by-buyer/:buyerId — отзывы, оставленные покупателем. */
  async function listReviewsByBuyer(buyerId: string, query?: ListReviewsQuery): Promise<CursorPaginatedReviewsResponseDto> {
    if (shouldLog) {
      logger.info('reviews.byBuyer.request', redactFields({ buyerId, ...query }));
    }
    const resp = await http.get<CursorPaginatedReviewsResponseDto>(getReviewsByBuyerPath(buyerId), {
      params: compactQuery(query),
    });
    if (shouldLog) {
      logger.info('reviews.byBuyer.response', redactFields({ buyerId, status: resp.status, count: resp.data?.items?.length }));
    }
    return resp.data;
  }

  /** GET /reviews/by-ad/:adId — отзывы по объявлению. */
  async function listReviewsByAd(adId: string, query?: ListReviewsQuery): Promise<CursorPaginatedReviewsResponseDto> {
    if (shouldLog) {
      logger.info('reviews.byAd.request', redactFields({ adId, ...query }));
    }
    const resp = await http.get<CursorPaginatedReviewsResponseDto>(getReviewsByAdPath(adId), {
      params: compactQuery(query),
    });
    if (shouldLog) {
      logger.info('reviews.byAd.response', redactFields({ adId, status: resp.status, count: resp.data?.items?.length }));
    }
    return resp.data;
  }

  /** GET /reviews/:id — один отзыв. */
  async function getReviewById(reviewId: string): Promise<ReviewPublicDto> {
    if (shouldLog) logger.info('reviews.getOne.request', redactFields({ reviewId }));
    const resp = await http.get<ReviewPublicDto>(getReviewByIdPath(reviewId));
    if (shouldLog) logger.info('reviews.getOne.response', redactFields({ reviewId, status: resp.status }));
    return resp.data;
  }

  /** POST /reviews — новый отзыв (buyer). */
  async function createReview(body: CreateReviewDto): Promise<ReviewDto> {
    if (shouldLog) {
      logger.info('reviews.create.request', redactFields({ adId: body.adId, rating: body.rating, commentLen: body.comment.length }));
    }
    const resp = await http.post<ReviewDto>(getCreateReviewPath(), body);
    if (shouldLog) {
      logger.info('reviews.create.response', redactFields({ status: resp.status, id: resp.data?.id }));
    }
    return resp.data;
  }

  /** DELETE /reviews/:id — удаление (роль/права по бэкенду). */
  async function deleteReview(reviewId: string): Promise<void> {
    if (shouldLog) logger.info('reviews.delete.request', redactFields({ reviewId }));
    await http.delete(getDeleteReviewPath(reviewId));
    if (shouldLog) logger.info('reviews.delete.response', redactFields({ reviewId, ok: true }));
  }

  /** POST /reviews/:reviewId/reply — ответ продавца. */
  async function createSellerReply(reviewId: string, body: CreateReviewReplyBody): Promise<ReviewReplyDto> {
    if (shouldLog) {
      logger.info('reviews.reply.create.request', redactFields({ reviewId, textLen: body.text.length }));
    }
    const resp = await http.post<ReviewReplyDto>(getCreateSellerReplyPath(reviewId), body);
    if (shouldLog) {
      logger.info('reviews.reply.create.response', redactFields({ reviewId, status: resp.status, id: resp.data?.id }));
    }
    return resp.data;
  }

  /** DELETE /reviews/:reviewId/reply — удалить ответ продавца. */
  async function deleteSellerReply(reviewId: string): Promise<void> {
    if (shouldLog) logger.info('reviews.reply.delete.request', redactFields({ reviewId }));
    await http.delete(getDeleteSellerReplyPath(reviewId));
    if (shouldLog) logger.info('reviews.reply.delete.response', redactFields({ reviewId, ok: true }));
  }

  /** POST /reviews/:reviewId/report — жалоба на отзыв (тело: { reason } по OpenAPI). */
  async function reportReview(reviewId: string, body: CreateReviewReportBody): Promise<ReviewReportDto> {
    if (shouldLog) {
      logger.info('reviews.report.create.request', redactFields({ reviewId, reasonLen: body.reason.length }));
    }
    const resp = await http.post<ReviewReportDto>(getReportReviewPath(reviewId), body);
    if (shouldLog) {
      logger.info('reviews.report.create.response', redactFields({ reviewId, status: resp.status, id: resp.data?.id }));
    }
    return resp.data;
  }

  /** GET /reviews/:reviewId/reports — список жалоб по отзыву (права по бэкенду). */
  async function listReviewReports(reviewId: string): Promise<ReviewReportsListDto> {
    if (shouldLog) logger.info('reviews.reports.list.request', redactFields({ reviewId }));
    const resp = await http.get<ReviewReportsListDto>(getListReviewReportsPath(reviewId));
    if (shouldLog) {
      logger.info('reviews.reports.list.response', redactFields({ reviewId, status: resp.status, count: resp.data?.items?.length }));
    }
    return resp.data;
  }

  return {
    listReviewsBySeller,
    listReviewsByBuyer,
    listReviewsByAd,
    getReviewById,
    createReview,
    deleteReview,
    createSellerReply,
    deleteSellerReply,
    reportReview,
    listReviewReports,
  };
}

export const reviewsApi = createReviewsApi();

export type ReviewsApi = ReturnType<typeof createReviewsApi>;
