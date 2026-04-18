import type { PaymentsTopUpCurrencyDto, PaymentsTopUpMethodDto } from '@/api/payments';

/**
 * Валюта для `POST /payments/top-up`.
 * Payme на бэкенде принимает только UZS (400: «PAYME поддерживает только UZS»).
 */
export function effectiveTopUpCurrencyForApi(
  method: PaymentsTopUpMethodDto,
  selectedCurrency: PaymentsTopUpCurrencyDto
): PaymentsTopUpCurrencyDto {
  if (method === 'PAYME') return 'UZS';
  return selectedCurrency;
}
