/**
 * Текст статуса от бэкенда (POST /reviews) → показывать ли UX «на модерации».
 * Явные значения + эвристика без ложных срабатываний на «published».
 */
export function isReviewAwaitingModeration(status: string | undefined | null): boolean {
  if (!status || typeof status !== 'string') return false;
  const s = status.trim().toLowerCase().replace(/-/g, '_');
  if (/(published|approved|active|live|visible)/i.test(s)) return false;
  if (/(pending|moderat|draft|submitted|review_)/i.test(s)) return true;
  return false;
}
