/**
 * Нормализация идентификатора объявления для избранного (trim, без сетевых вызовов).
 */

export function normalizeFavoriteAdId(raw: string): string {
  return raw.trim();
}

export function isValidFavoriteAdId(normalized: string): boolean {
  return normalized.length > 0;
}
