export type MapPickerPriceDisplayInput = {
  priceLabel: string;
  currencySymbol?: string;
};

function labelAlreadyHasCurrencySymbol(priceLabel: string, currencySymbol: string): boolean {
  if (priceLabel.includes(currencySymbol)) {
    return true;
  }
  const lower = priceLabel.toLowerCase();
  if (currencySymbol === 'сум' && lower.includes('сум')) {
    return true;
  }
  if (currencySymbol === '₽' && (priceLabel.includes('₽') || /руб/i.test(priceLabel))) {
    return true;
  }
  if (currencySymbol === '$' && (priceLabel.includes('$') || /\bUSD\b/i.test(priceLabel))) {
    return true;
  }
  return false;
}

/** Нормализует «USD» к знаку доллара, если задан символ $. */
function normalizeUsdToDollarSign(priceLabel: string, currencySymbol: string): string {
  if (currencySymbol !== '$') {
    return priceLabel;
  }
  return priceLabel.replace(/\s+USD\b/gi, ' $').trim();
}

/**
 * Форматирует строку цены для карты и списка: явный символ валюты, без дублирования.
 */
export function formatMapPickerPriceForDisplay(listing: MapPickerPriceDisplayInput): string {
  const raw = listing.priceLabel.trim();
  const sym = listing.currencySymbol?.trim();
  if (!sym) {
    return raw;
  }

  let out = normalizeUsdToDollarSign(raw, sym);
  if (labelAlreadyHasCurrencySymbol(out, sym)) {
    return out;
  }

  return `${out} ${sym}`.trim();
}
