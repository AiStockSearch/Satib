import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import { ConsoleLogger } from '@/core/logger/ConsoleLogger';
import { redactFields } from '@/core/logger/Logger';

import type { PaymentStatusDto, ServiceWithVariantsDto, TopUpDto, TopUpResponseDto } from './payments.types';

type PaymentsApiDeps = {
  baseUrl?: string | null;
};

export function createPaymentsApi(deps: PaymentsApiDeps = {}) {
  const http = createAuthenticatedAxiosClient({ baseUrl: deps.baseUrl });
  const logger = new ConsoleLogger({ debugEnabled: false, prefix: '[paymentsApi]' });

  async function topUp(body: TopUpDto): Promise<TopUpResponseDto> {
    logger.info('payments.topUp.request', redactFields({ endpoint: '/payments/top-up', method: body.method }));
    const resp = await http.post<TopUpResponseDto>('/payments/top-up', body);
    logger.info(
      'payments.topUp.response',
      redactFields({
        endpoint: '/payments/top-up',
        status: resp.status,
        hasRedirectUrl: Boolean(resp.data?.redirectUrl),
      })
    );
    return resp.data;
  }

  async function getStatus(id: string): Promise<PaymentStatusDto> {
    logger.info('payments.status.request', redactFields({ endpoint: '/payments/status/:id', hasId: Boolean(id) }));
    const resp = await http.get<PaymentStatusDto>(`/payments/status/${id}`);
    logger.info(
      'payments.status.response',
      redactFields({ endpoint: '/payments/status/:id', status: resp.status, hasId: Boolean(resp.data?.id) })
    );
    return resp.data;
  }

  async function getActiveServices(params?: { lang?: 'ru' | 'uz' | 'tj'; xLocale?: string }): Promise<ServiceWithVariantsDto[]> {
    const q = params?.lang ? { lang: params.lang } : undefined;
    const headers = params?.xLocale ? { 'x-locale': params.xLocale } : undefined;
    logger.info('payments.services.request', redactFields({ endpoint: '/payments/services', lang: params?.lang ?? null }));
    const resp = await http.get<ServiceWithVariantsDto[]>('/payments/services', { params: q, headers });
    logger.info('payments.services.response', redactFields({ endpoint: '/payments/services', status: resp.status }));
    return resp.data;
  }

  return {
    topUp,
    getStatus,
    getActiveServices,
  };
}

export const paymentsApi = createPaymentsApi();

