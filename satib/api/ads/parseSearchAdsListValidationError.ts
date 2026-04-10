import { getHttpErrorDto, joinHttpErrorMessage } from '@/api/http/httpError';

/**
 * Коды из `memory-bank/backend-handoff-search-ads-query-2026-04-10.md` §4 (+ расширения).
 * `SORT_QUERY_REJECTED` — ответ NestJS, если `sort` не в whitelist DTO публичной ленты.
 */
export type SearchAdsListValidationErrorKey =
  | 'INVALID_SORT'
  | 'INVALID_QUERY_PARAM'
  | 'INVALID_CURSOR'
  | 'SORT_QUERY_REJECTED'
  | 'UNKNOWN_VALIDATION';

/**
 * Разбор 400 от публичных лент `/search/ads`, `/ads` (валидация query).
 * Не логирует и не включает PII — только статус + machine-readable message из DTO.
 */
export function parseSearchAdsListValidationError(err: unknown): SearchAdsListValidationErrorKey | null {
  const nestedStatus =
    typeof (err as { response?: { status?: unknown } })?.response?.status === 'number'
      ? ((err as { response: { status: number } }).response.status as number)
      : null;
  const dto = getHttpErrorDto(err);
  const status = dto?.statusCode ?? nestedStatus;
  if (status !== 400) return null;

  const msg = joinHttpErrorMessage(dto?.message) ?? '';
  const compact = msg.replace(/\s+/g, ' ').trim();

  if (compact === 'INVALID_SORT') return 'INVALID_SORT';
  if (compact === 'INVALID_QUERY_PARAM' || /^INVALID_QUERY/i.test(compact)) return 'INVALID_QUERY_PARAM';
  if (compact === 'INVALID_CURSOR' || compact.includes('INVALID_CURSOR')) return 'INVALID_CURSOR';
  if (/sort should not exist/i.test(compact)) return 'SORT_QUERY_REJECTED';
  if (compact.length > 0) return 'UNKNOWN_VALIDATION';
  return null;
}
