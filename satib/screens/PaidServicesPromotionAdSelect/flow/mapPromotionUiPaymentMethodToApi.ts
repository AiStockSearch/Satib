import type { PromoteAdMethodDto } from '@/api/ads';

/** Соответствие id из `PaymentMethodModal` и поля `method` в Ads promote API. */
export function mapPromotionUiPaymentMethodToApi(methodId: string | null): PromoteAdMethodDto | null {
  if (methodId === 'wallet') return 'INTERNAL';
  if (methodId === 'payme') return 'PAYME';
  if (methodId === 'click') return 'CLICK';
  return null;
}
