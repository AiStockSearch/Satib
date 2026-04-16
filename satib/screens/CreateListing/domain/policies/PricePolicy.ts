import type { AdsCurrencyDto, AdsMarketDto } from '@/api/ads';

type PriceModeResult =
  | { mode: 'fixed' }
  | { mode: 'negotiable' }
  | { mode: 'exchange' }
  | { mode: 'free' };

type PriceCurrencyResult = {
  currency: AdsCurrencyDto;
  source: 'draft' | 'marketDefault';
};

type PricePolicyDraftOptionsInput = {
  negotiable?: boolean | null;
  exchangePossible?: boolean | null;
};

type PricePolicyDraftInput = {
  priceAmount?: unknown;
  priceCurrency?: AdsCurrencyDto | null;
  options?: PricePolicyDraftOptionsInput | null;
};

type PricePolicyCurrencyInput = {
  draft: PricePolicyDraftInput;
  market: AdsMarketDto;
};

function defaultCurrencyForMarket(market: AdsMarketDto): AdsCurrencyDto {
  switch (market) {
    case 'kz':
      return 'KZT';
    case 'tj':
      return 'TJS';
    case 'uz':
    default:
      return 'UZS';
  }
}

function normalizeDraftCurrency(input: unknown): AdsCurrencyDto | null {
  const raw = String(input ?? '')
    .trim()
    .toUpperCase();
  if (!raw) return null;
  if (raw === 'UZS' || raw === 'USD' || raw === 'KZT' || raw === 'TJS') return raw;
  if (raw === 'SOM') return 'UZS';
  if (raw === 'TENGE') return 'KZT';
  if (raw === 'SOMONI') return 'TJS';
  return null;
}

function parsePriceAmount(input: unknown): number | null {
  const raw = String(input ?? '').trim();
  if (!raw) return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

export function createPricePolicy() {
  const resolvePriceMode = (draft: PricePolicyDraftInput): PriceModeResult => {
    const isNegotiable = Boolean(draft?.options?.negotiable);
    const isExchange = Boolean(draft?.options?.exchangePossible);

    if (isNegotiable) return { mode: 'negotiable' };
    if (isExchange) return { mode: 'exchange' };

    const raw = String(draft?.priceAmount ?? '').trim();
    if (!raw) return { mode: 'free' };

    return { mode: 'fixed' };
  };

  const resolveCurrency = (input: PricePolicyCurrencyInput): PriceCurrencyResult => {
    const draftCurrency = normalizeDraftCurrency(input.draft?.priceCurrency);
    if (draftCurrency) return { currency: draftCurrency, source: 'draft' };
    return { currency: defaultCurrencyForMarket(input.market), source: 'marketDefault' };
  };

  return {
    resolvePriceMode(draft: PricePolicyDraftInput): PriceModeResult {
      return resolvePriceMode(draft);
    },

    resolveCurrency(input: PricePolicyCurrencyInput): PriceCurrencyResult {
      return resolveCurrency(input);
    },

    buildPriceFields(input: PricePolicyCurrencyInput) {
      const mode = resolvePriceMode(input.draft);
      const currency = resolveCurrency(input);

      if (mode.mode === 'free') return { isFree: true as const };
      if (mode.mode === 'exchange') return { isExchange: true as const };
      if (mode.mode === 'negotiable') return { isNegotiable: true as const };

      const parsed = parsePriceAmount(input.draft?.priceAmount);
      if (parsed == null) return {};
      return {
        price: parsed,
        priceCurrency: currency.currency,
      };
    },
  };
}
