import axios, { type AxiosInstance } from 'axios';
import type { TraceableRequestConfig } from '@/api/http/tracing';
import { traceRequestError, traceRequestSuccess, traceRequestSummary } from '@/api/http/tracing';

/**
 * Public axios client: только tracing на response (без auth/refresh).
 */
export function installPublicResponseInterceptor(client: AxiosInstance): void {
  client.interceptors.response.use(
    (response) => {
      const traceableConfig = response.config as TraceableRequestConfig;
      traceRequestSuccess(traceableConfig, response.status, 'public');
      traceRequestSummary({
        scope: 'public',
        requestId: traceableConfig._traceRequestId ?? null,
        method: (traceableConfig.method ?? 'GET').toUpperCase(),
        url: traceableConfig.url ?? '',
        status: response.status,
        outcome: 'ok',
      });
      return response;
    },
    (error: unknown) => {
      traceRequestError(error, 'public');
      const cfg = axios.isAxiosError(error) ? (error.config as TraceableRequestConfig | undefined) : undefined;
      traceRequestSummary({
        scope: 'public',
        requestId: cfg?._traceRequestId ?? null,
        method: cfg?.method ? String(cfg.method).toUpperCase() : 'GET',
        url: cfg?.url ?? '',
        status: axios.isAxiosError(error) ? error.response?.status ?? null : null,
        outcome: 'error',
      });
      return Promise.reject(error);
    }
  );
}
