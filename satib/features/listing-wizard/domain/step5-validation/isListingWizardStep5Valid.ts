import type { ListingWizardPriceOptions } from '../../model/listingWizardState';

function parsePositiveInt(input: string): number | null {
  const trimmed = String(input).trim();
  if (trimmed.length === 0) return null;
  if (!/^[0-9]+$/.test(trimmed)) return null;
  const n = Number(trimmed);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function isListingWizardStep5Valid(params: {
  priceAmount: string;
  options: ListingWizardPriceOptions;
  contactPhone: string;
}): boolean {
  // Обмен или договорная — сумма не обязательна.
  if (params.options.exchangePossible) return true;
  if (params.options.negotiable) return true;

  // TODO(product): уточнить, обязателен ли contactPhone для перехода на превью/публикацию.
  // Пока валидируем только цену.
  return parsePositiveInt(params.priceAmount) !== null;
}

