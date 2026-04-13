import type { PromotionDraft } from './promotionDraft';
import { PAID_SERVICES_TOP_DAY_OPTIONS } from './promotionDraft';

export type AppliedCalcRow =
  | { kind: 'number'; field: 'adsCount' | 'boostsCount' | 'topDays'; value: number }
  | {
      kind: 'toggle';
      field: 'reels' | 'priceHighlight' | 'colorHighlight' | 'urgent' | 'autoRenew';
      on: boolean;
    };

const TOGGLE_ORDER = ['reels', 'priceHighlight', 'colorHighlight', 'urgent', 'autoRenew'] as const;

type ToggleField = (typeof TOGGLE_ORDER)[number];

const TOGGLE_PRICES: Record<ToggleField, number> = {
  reels: 7000,
  priceHighlight: 3000,
  colorHighlight: 5000,
  urgent: 8000,
  autoRenew: 2000,
};

function getTopFirstDayPriceSom(draft: PromotionDraft): number {
  if (!draft.services.top || !draft.top.enabled) {
    return 0;
  }
  const { days } = draft.top;
  if (typeof days !== 'number' || days <= 0) {
    return 0;
  }
  const option = PAID_SERVICES_TOP_DAY_OPTIONS.find((o) => o.days === days);
  return option ? option.firstDayPriceSom : 0;
}

export function buildAppliedCalculatorModel(input: {
  adsCount: number;
  boostsCount: number;
  draft: PromotionDraft;
}): { rows: AppliedCalcRow[]; perDaySom: number; totalSomV1: number } {
  const { adsCount, boostsCount, draft } = input;
  const rows: AppliedCalcRow[] = [];

  rows.push({ kind: 'number', field: 'adsCount', value: adsCount });

  if (boostsCount > 0) {
    rows.push({ kind: 'number', field: 'boostsCount', value: boostsCount });
  }

  let perDaySom = 0;

  const includeTopDaysRow =
    draft.services.top &&
    draft.top.enabled &&
    typeof draft.top.days === 'number' &&
    draft.top.days > 0;

  if (includeTopDaysRow) {
    rows.push({ kind: 'number', field: 'topDays', value: draft.top.days });
    perDaySom += getTopFirstDayPriceSom(draft);
  }

  for (const field of TOGGLE_ORDER) {
    if (draft.services[field]) {
      rows.push({ kind: 'toggle', field, on: draft.services[field] });
      perDaySom += TOGGLE_PRICES[field];
    }
  }

  return { rows, perDaySom, totalSomV1: perDaySom };
}
