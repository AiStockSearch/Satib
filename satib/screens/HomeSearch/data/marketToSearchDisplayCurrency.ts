/** Валюта отображения для `/ads/search` по коду рынка приложения. */
export function marketToSearchDisplayCurrency(market: string): string {
  const m = market.toLowerCase();
  if (m === 'uz') return 'UZS';
  if (m === 'kz') return 'KZT';
  if (m === 'tj') return 'TJS';
  if (m === 'ru') return 'USD';
  return 'UZS';
}
