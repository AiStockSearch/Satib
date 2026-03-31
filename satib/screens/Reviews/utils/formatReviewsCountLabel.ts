export type ReviewsCountWordForms = {
  zero: string;
  one: string;
  few: string;
  many: string;
};

/**
 * Подпись «N отзыв(ов)»; при `hasMore` — префикс «N+» и форма many.
 */
export function formatReviewsCountLabel(n: number, hasMore: boolean, words: ReviewsCountWordForms): string {
  if (n <= 0 && !hasMore) return words.zero;
  const prefix = hasMore ? `${n}+` : String(n);
  if (hasMore) return `${prefix} ${words.many}`;
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${prefix} ${words.one}`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return `${prefix} ${words.few}`;
  return `${prefix} ${words.many}`;
}
