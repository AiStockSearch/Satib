import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import {
  getPaymentsServicesPath,
  getPaymentsStatusLogPath,
  getPaymentsStatusPath,
  getPaymentsTopUpPath,
} from '@/api/payments/paymentsEndpoints';
import { ConsoleLogger, getGlobalAppLogger, redactFields } from '@/core/logger';

import type {
  PaymentStatusDto,
  ServiceWithVariantsDto,
  TopUpDto,
  TopUpResponseDto,
} from './payments.types';

type PaymentsApiDeps = {
  baseUrl?: string | null;
};

export function createPaymentsApi(deps: PaymentsApiDeps = {}) {
  const http = createAuthenticatedAxiosClient({ baseUrl: deps.baseUrl });
  const logger = new ConsoleLogger({ debugEnabled: false, prefix: '[paymentsApi]' });
  const appLogger = getGlobalAppLogger();

  async function topUp(body: TopUpDto): Promise<TopUpResponseDto> {
    appLogger?.logApiStart({
      method: 'POST',
      urlKey: getPaymentsTopUpPath(),
      body: redactFields(body as Record<string, unknown>),
      sensitive: true,
    });
    logger.info(
      'payments.topUp.request',
      redactFields({ endpoint: getPaymentsTopUpPath(), method: body.method })
    );
    const startedAt = Date.now();
    try {
      const resp = await http.post<TopUpResponseDto>(getPaymentsTopUpPath(), body);
      appLogger?.logApiSuccess({
        method: 'POST',
        urlKey: getPaymentsTopUpPath(),
        status: resp.status,
        durationMs: Date.now() - startedAt,
        response: {
          hasRedirectUrl: Boolean(resp.data?.redirectUrl),
        },
      });
      logger.info(
        'payments.topUp.response',
        redactFields({
          endpoint: getPaymentsTopUpPath(),
          status: resp.status,
          hasRedirectUrl: Boolean(resp.data?.redirectUrl),
        })
      );
      return resp.data;
    } catch (error) {
      appLogger?.logApiFail({
        method: 'POST',
        urlKey: getPaymentsTopUpPath(),
        status: null,
        durationMs: Date.now() - startedAt,
        message: error instanceof Error ? error.message : 'payments.topUp.failed',
        body: redactFields(body as Record<string, unknown>),
        sensitive: true,
      });
      throw error;
    }
  }

  async function getStatus(id: string): Promise<PaymentStatusDto> {
    appLogger?.logApiStart({
      method: 'GET',
      urlKey: getPaymentsStatusLogPath(),
      params: { hasId: Boolean(id) },
    });
    logger.info(
      'payments.status.request',
      redactFields({ endpoint: getPaymentsStatusLogPath(), hasId: Boolean(id) })
    );
    const startedAt = Date.now();
    try {
      const resp = await http.get<PaymentStatusDto>(getPaymentsStatusPath(id));
      appLogger?.logApiSuccess({
        method: 'GET',
        urlKey: getPaymentsStatusLogPath(),
        status: resp.status,
        durationMs: Date.now() - startedAt,
        response: { hasId: Boolean(resp.data?.id) },
      });
      logger.info(
        'payments.status.response',
        redactFields({
          endpoint: getPaymentsStatusLogPath(),
          status: resp.status,
          hasId: Boolean(resp.data?.id),
        })
      );
      return resp.data;
    } catch (error) {
      appLogger?.logApiFail({
        method: 'GET',
        urlKey: getPaymentsStatusLogPath(),
        status: null,
        durationMs: Date.now() - startedAt,
        message: error instanceof Error ? error.message : 'payments.status.failed',
        params: { hasId: Boolean(id) },
      });
      throw error;
    }
  }

  async function getActiveServices(params?: {
    lang?: 'ru' | 'uz' | 'tj';
    xLocale?: string;
  }): Promise<ServiceWithVariantsDto[]> {
    const q = params?.lang ? { lang: params.lang } : undefined;
    const headers = params?.xLocale ? { 'x-locale': params.xLocale } : undefined;
    appLogger?.logApiStart({
      method: 'GET',
      urlKey: getPaymentsServicesPath(),
      params: q,
    });
    logger.info(
      'payments.services.request',
      redactFields({ endpoint: getPaymentsServicesPath(), lang: params?.lang ?? null })
    );
    const startedAt = Date.now();
    try {
      const resp = await http.get<ServiceWithVariantsDto[]>(getPaymentsServicesPath(), {
        params: q,
        headers,
      });
      appLogger?.logApiSuccess({
        method: 'GET',
        urlKey: getPaymentsServicesPath(),
        status: resp.status,
        durationMs: Date.now() - startedAt,
        response: { itemsCount: Array.isArray(resp.data) ? resp.data.length : 0 },
      });
      logger.info(
        'payments.services.response',
        redactFields({ endpoint: getPaymentsServicesPath(), status: resp.status })
      );
      return resp.data;
    } catch (error) {
      appLogger?.logApiFail({
        method: 'GET',
        urlKey: getPaymentsServicesPath(),
        status: null,
        durationMs: Date.now() - startedAt,
        message: error instanceof Error ? error.message : 'payments.services.failed',
        params: q,
      });
      throw error;
    }
  }

  return {
    topUp,
    getStatus,
    getActiveServices,
  };
}

export const paymentsApi = createPaymentsApi();
