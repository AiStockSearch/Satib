export type PaymentsTopUpMethodDto = 'CLICK' | 'PAYME' | 'INTERNAL';

export type TopUpDto = {
  amount: number;
  method: PaymentsTopUpMethodDto;
  idempotencyKey: string;
};

export type TopUpResponseDto = {
  redirectUrl: string;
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

