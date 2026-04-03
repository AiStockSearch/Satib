import axios from 'axios';

export type ReviewsListQueryErrorKind = 'gatewayOrTimeout' | 'network' | 'generic';

/**
 * Тексты пустого состояния списка отзывов: 504/502/503, client timeout, offline.
 */
export function classifyReviewsListQueryError(error: unknown): ReviewsListQueryErrorKind {
  if (!axios.isAxiosError(error)) return 'generic';
  const status = error.response?.status;
  if (status === 504 || status === 502 || status === 503) return 'gatewayOrTimeout';
  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') return 'gatewayOrTimeout';
  if (!error.response && (error.message === 'Network Error' || error.code === 'ERR_NETWORK')) {
    return 'network';
  }
  return 'generic';
}
