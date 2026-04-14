export type AdSelectionTotalsInput = {
  perAdPrice: number;
  selectedCount: number;
};

export type AdSelectionTotals = {
  selectedCount: number;
  perAdPrice: number;
  totalPrice: number;
};

function normalizeSelectedCount(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.max(0, Math.floor(value));
}

function normalizePerAdPrice(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.max(0, value);
}

export function buildAdSelectionTotals(input: AdSelectionTotalsInput): AdSelectionTotals {
  const selectedCount = normalizeSelectedCount(input.selectedCount);
  const perAdPrice = normalizePerAdPrice(input.perAdPrice);

  return {
    selectedCount,
    perAdPrice,
    totalPrice: perAdPrice * selectedCount,
  };
}
