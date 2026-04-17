export type PaymentsTopUpMethodDto = 'CLICK' | 'PAYME' | 'INTERNAL';

/** Валюта кошелька в `POST /payments/top-up` (как в Payments Swagger). */
export type PaymentsTopUpCurrencyDto = 'UZS' | 'USD' | 'KZT' | 'TJS' | 'som' | 'tenge' | 'somoni';

export type TopUpDto = {
  amount: number;
  method: PaymentsTopUpMethodDto;
  idempotencyKey: string;
  /** Если не задано, подставляется из `EXPO_PUBLIC_SATIB_PAYMENTS_TOP_UP_CURRENCY` или `UZS`. */
  currency?: PaymentsTopUpCurrencyDto;
};

/**
 * Ответ `POST /serverApi/payments/top-up`.
 * Payme/Click обычно возвращают `redirectUrl` для внешнего редиректа;
 * internal-сценарии могут вернуть `null`, пустую строку или не включать поле —
 * вызывающий код должен ветвиться по `method`/наличию URL.
 */
export type TopUpResponseDto = {
  redirectUrl?: string | null;
  idempotencyKey: string;
};

export type PaymentAmountDto = {
  value: number;
  currency: string;
};

export type PaymentFailureDto = {
  code: string;
  message: string;
};

export type PaymentStatusDto = {
  id: string;
  userId: string;
  amount: PaymentAmountDto;
  status: string;
  description?: string | null;
  failure?: PaymentFailureDto | null;
  createdAt: string;
  updatedAt: string;
  paidAt?: string | null;
};

export type PaymentsServiceNameDto = 'TOP' | 'PRICE_HIGHLIGHT' | 'AD_HIGHLIGHT' | 'URGENT' | 'AUTO_RENEW';

export type ServiceVariantDto = {
  id: string;
  code: PaymentsServiceNameDto;
  durationDays: number;
  price: string;
  currency: string;
  autoBump: boolean;
  active: boolean;
  description?: string | null;
  metadata?: Record<string, unknown> | null;
};

export type ServiceWithVariantsDto = {
  name: PaymentsServiceNameDto;
  variants: ServiceVariantDto[];
};

