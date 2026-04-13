/** Известные коды ошибок батча медиа (см. runListingAdMediaPhases / uploadMediaBatch). */
const KNOWN_MEDIA_FAILURE_KEYS = new Set([
  'copy_failed',
  'unsupported_uri_scheme',
  'unsupported_mime_type',
  'upload_failed',
]);

/**
 * Сводит сырое сообщение ошибки загрузки к безопасному ключу для UI-журнала (без путей, URL, текста API).
 */
export function mediaUploadFailureLogKey(raw?: string): string {
  if (!raw?.trim()) return 'unknown';
  const t = raw.trim();
  if (KNOWN_MEDIA_FAILURE_KEYS.has(t)) return t;
  const lower = t.toLowerCase();
  if (lower.includes('unsupported_mime')) return 'unsupported_mime_type';
  if (lower.includes('unsupported_uri')) return 'unsupported_uri_scheme';
  if (lower.includes('copy_failed')) return 'copy_failed';
  if (/^[a-z][a-z0-9_]{0,63}$/.test(t)) return t;
  return 'unknown';
}

const KNOWN_PERSIST_BLOCKED_KEYS = new Set([
  'missing_location',
  'missing_country_code',
  'unknown_region',
  'missing_category',
  'missing_city_name',
  'missing_uploader',
  'missing_uploaded_refs',
]);

/** Причины persist blocked из домена — только snake_case идентификаторы. */
export function persistBlockedReasonLogKey(raw: string): string {
  const t = raw.trim();
  if (KNOWN_PERSIST_BLOCKED_KEYS.has(t)) return t;
  if (/^[a-z][a-z0-9_]{0,63}$/.test(t)) return t;
  return 'unknown';
}

/**
 * Классификация неуспеха persist для журнала без текста ответа API.
 */
export function persistHttpFailureLogKey(status: number | null | undefined): string {
  if (status == null || status === 0) return 'unknown';
  if (status === 401 || status === 419) return 'http_401';
  if (status === 403) return 'http_403';
  if (status >= 500) return 'http_5xx';
  if (status >= 400) return 'http_4xx';
  return 'http_error';
}
