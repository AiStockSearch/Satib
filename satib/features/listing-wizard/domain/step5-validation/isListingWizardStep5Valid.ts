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
  // Бесплатно — отдельный режим (priceAmount пустой, без exchange/negotiable).
  // В этом режиме цена не требуется.
  const isFreeMode = params.priceAmount.trim().length === 0 && !params.options.exchangePossible && !params.options.negotiable;
  if (isFreeMode) return true;

  // Обмен или договорная — сумма не обязательна.
  if (params.options.exchangePossible) return true;
  if (params.options.negotiable) return true;

  // TODO(product): уточнить, обязателен ли contactPhone для перехода на превью/публикацию.
  // Пока валидируем только цену.
  return parsePositiveInt(params.priceAmount) !== null;
}

