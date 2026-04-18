import type { PaymentsTopUpCurrencyDto } from './payments.types';

/** Порядок валют на экране «Мой кошелёк» (совпадает с enum в Payments Swagger). */
export const WALLET_TOP_UP_CURRENCIES_ORDER: readonly PaymentsTopUpCurrencyDto[] = [
  'UZS',
  'USD',
  'KZT',
  'TJS',
];
