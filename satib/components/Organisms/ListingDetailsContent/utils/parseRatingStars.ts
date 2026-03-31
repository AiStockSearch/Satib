/**
 * Превращает строку рейтинга с бэка («4,0», «4.9», «★ 5») в число заполненных звёзд 0–5.
 */
export function parseRatingStars(ratingText: string): number {
  const compact = ratingText.replace(/\s/g, '').replace(',', '.');
  const cleaned = compact.replace(/^[^\d.-]+/, '');
  const n = Number.parseFloat(cleaned);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(5, Math.round(n)));
}
