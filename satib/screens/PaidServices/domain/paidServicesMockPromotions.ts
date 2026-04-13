/** Демо-данные вкладки «Продвижение» (мок). */
export type PaidServicePromotionMock = {
  id: string;
  discountPercent: number;
  totalSom: number;
  perDaySom: number;
  durationDays: number;
};

export const PAID_SERVICES_MOCK_PROMOTIONS: readonly PaidServicePromotionMock[] = [
  { id: 'pro-3', discountPercent: 8, totalSom: 2_490, perDaySom: 830, durationDays: 3 },
  { id: 'pro-7', discountPercent: 10, totalSom: 4_990, perDaySom: 713, durationDays: 7 },
  { id: 'pro-14', discountPercent: 12, totalSom: 8_990, perDaySom: 642, durationDays: 14 },
] as const;

export const PAID_SERVICES_DEFAULT_PROMOTION_ID = 'pro-7';
