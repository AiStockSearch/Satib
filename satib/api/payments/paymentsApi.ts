import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import {
  getPaymentsServicesPath,
  getPaymentsStatusLogPath,
  getPaymentsStatusPath,
  getPaymentsTopUpPath,
} from '@/api/payments/paymentsEndpoints';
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
    logger.info('payments.topUp.request', redactFields({ endpoint: getPaymentsTopUpPath(), method: body.method }));
    const resp = await http.post<TopUpResponseDto>(getPaymentsTopUpPath(), body);
    logger.info(
      'payments.topUp.response',
      redactFields({
        endpoint: getPaymentsTopUpPath(),
        status: resp.status,
        hasRedirectUrl: Boolean(resp.data?.redirectUrl),
      })
    );
    return resp.data;
  }

  async function getStatus(id: string): Promise<PaymentStatusDto> {
    logger.info('payments.status.request', redactFields({ endpoint: getPaymentsStatusLogPath(), hasId: Boolean(id) }));
    const resp = await http.get<PaymentStatusDto>(getPaymentsStatusPath(id));
    logger.info(
      'payments.status.response',
      redactFields({ endpoint: getPaymentsStatusLogPath(), status: resp.status, hasId: Boolean(resp.data?.id) })
    );
    return resp.data;
  }

  async function getActiveServices(params?: { lang?: 'ru' | 'uz' | 'tj'; xLocale?: string }): Promise<ServiceWithVariantsDto[]> {
    const q = params?.lang ? { lang: params.lang } : undefined;
    const headers = params?.xLocale ? { 'x-locale': params.xLocale } : undefined;
    logger.info('payments.services.request', redactFields({ endpoint: getPaymentsServicesPath(), lang: params?.lang ?? null }));
    const resp = await http.get<ServiceWithVariantsDto[]>(getPaymentsServicesPath(), { params: q, headers });
    logger.info('payments.services.response', redactFields({ endpoint: getPaymentsServicesPath(), status: resp.status }));
    return resp.data;
  }

  return {
    topUp,
    getStatus,
    getActiveServices,
  };
}

export const paymentsApi = createPaymentsApi();

