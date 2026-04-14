import type { ListingPriceBadge, ListingPriceDisplay, ListingPriceKind } from './types';

type BuildListingPriceDisplayInput = {
  mode: ListingPriceKind;
  amount?: number;
  currency?: string;
  paidStatusCodes: string[];
};

const PRICE_TEXT_BY_KIND: Record<Exclude<ListingPriceKind, 'fixed'>, string> = {
  negotiable: 'Договорная',
  free: 'Бесплатно',
  exchange: 'Обмен',
  missing: 'Цена не указана',
};

function collectPriceBadges(codes: string[]): ListingPriceBadge[] {
  const normalized = new Set(codes.map((code) => code.trim().toLowerCase()).filter(Boolean));
  const badges: ListingPriceBadge[] = [];

  if (normalized.has('urgent')) badges.push('urgent');
  if (normalized.has('top')) badges.push('top');

  return badges;
}

function formatFixedListingPrice(amount: number, currency?: string): string {
  const formattedAmount = new Intl.NumberFormat('ru-RU').format(amount).replace(/\u00A0/g, ' ');
  const normalizedCurrency = String(currency ?? '').trim().toUpperCase();
  if (
    !normalizedCurrency ||
    normalizedCurrency === 'UZS' ||
    normalizedCurrency === 'СУМ' ||
    normalizedCurrency === 'SUM'
  ) {
    return `${formattedAmount} сум`;
  }
  return `${formattedAmount} ${normalizedCurrency}`;
}

export function buildListingPriceDisplay(input: BuildListingPriceDisplayInput): ListingPriceDisplay {
  const badges = collectPriceBadges(input.paidStatusCodes);
  const isHighlighted = badges.length > 0;

  if (
    input.mode === 'fixed' &&
    typeof input.amount === 'number' &&
    Number.isFinite(input.amount) &&
    input.amount >= 0
  ) {
    return {
      kind: 'fixed',
      text: formatFixedListingPrice(input.amount, input.currency),
      isHighlighted,
      badges,
    };
  }

  const fallbackKind: Exclude<ListingPriceKind, 'fixed'> = input.mode === 'fixed' ? 'missing' : input.mode;

  return {
    kind: fallbackKind,
    text: PRICE_TEXT_BY_KIND[fallbackKind],
    isHighlighted,
    badges,
  };
}
