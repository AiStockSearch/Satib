export type ListingPriceKind = 'fixed' | 'free' | 'exchange' | 'negotiable' | 'unknown';

export type ListingPriceLabels = {
  free: string;
  exchange: string;
  negotiable: string;
  /** Что показывать, если нет fixed-цены и нет флагов режимов. */
  missing: string;
};

export type ListingPriceHint = {
  kind: ListingPriceKind;
  /** Уже локализованный/готовый к показу текст цены для UI. */
  text: string;
};

export function resolveListingPriceKindFromFlags(flags: {
  isFree?: boolean;
  isExchange?: boolean;
  isNegotiable?: boolean;
}): ListingPriceKind {
  if (Boolean(flags.isFree)) return 'free';
  if (Boolean(flags.isExchange)) return 'exchange';
  if (Boolean(flags.isNegotiable)) return 'negotiable';
  return 'fixed';
}

export function resolveListingPriceHintFromListDto<
  T extends {
    isFree?: boolean;
    isExchange?: boolean;
    isNegotiable?: boolean;
    price?: number;
    currency?: string;
  },
>(
  dto: T,
  opts: {
    labels: ListingPriceLabels;
    formatFixed: (amount: number, currency: string) => string;
  }
): ListingPriceHint {
  const kind = resolveListingPriceKindFromFlags(dto);
  if (kind === 'free') return { kind, text: opts.labels.free };
  if (kind === 'exchange') return { kind, text: opts.labels.exchange };
  if (kind === 'negotiable') return { kind, text: opts.labels.negotiable };

  const amount = dto.price;
  if (typeof amount === 'number' && Number.isFinite(amount)) {
    const currency = String(dto.currency ?? '').trim();
    return { kind: 'fixed', text: opts.formatFixed(amount, currency) };
  }

  return { kind: 'unknown', text: opts.labels.missing };
}

