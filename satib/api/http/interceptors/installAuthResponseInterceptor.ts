import axios, { type AxiosError, type AxiosInstance } from 'axios';
import type { TraceableRequestConfig } from '@/api/http/tracing';
import { isAxiosErrorWithStatus } from '@/api/http/interceptors/authInterceptorUtils';
import {
  traceRequestError,
  traceRequestSuccess,
  traceRequestSummary,
  traceRefreshError,
  traceRefreshRequest,
  traceRefreshResponse,
  traceRefreshSkipped,
} from '@/api/http/tracing';

export function installAuthResponseInterceptor(
  client: AxiosInstance,
  deps: {
    tokenManager: { refreshAccessToken(): Promise<string> };
  }
): void {
  const { tokenManager: tm } = deps;
  // Aggregate refresh telemetry for 401 bursts:
  // only the first ("leader") request logs refresh request/result.
  let refreshTelemetryInFlight = false;

  client.interceptors.response.use(
    (response) => {
      const traceableConfig = response.config as TraceableRequestConfig;
      traceRequestSuccess(traceableConfig, response.status, 'auth');
      traceRequestSummary({
        scope: 'auth',
        requestId: traceableConfig._traceRequestId ?? null,
        method: (traceableConfig.method ?? 'GET').toUpperCase(),
        url: traceableConfig.url ?? '',
        status: response.status,
        outcome: 'ok',
        didRetry: Boolean(traceableConfig._didRetry),
      });
      return response;
    },
    async (error: unknown) => {
      traceRequestError(error, 'auth');

      const rawConfig = axios.isAxiosError(error) ? (error.config as TraceableRequestConfig | undefined) : undefined;
      const requestId = rawConfig?._traceRequestId ?? null;
      const status = axios.isAxiosError(error) ? error.response?.status ?? null : null;

      if (!isAxiosErrorWithStatus(error, 401)) {
        const reason =
          axios.isAxiosError(error) && (error.code === 'ECONNABORTED' || error.message.toLowerCase().includes('timeout'))
            ? 'timeout_or_network'
            : 'not_401';

        traceRefreshSkipped({
          scope: 'auth',
          requestId,
          status,
          reason,
          code: axios.isAxiosError(error) ? error.code ?? null : null,
        });

        traceRequestSummary({
          scope: 'auth',
          requestId,
          method: rawConfig?.method ? String(rawConfig.method).toUpperCase() : 'GET',
          url: rawConfig?.url ?? '',
          status,
          outcome: 'error',
          refresh: 'skipped',
          reason,
        });

        throw error;
      }

      const config = (error as AxiosError).config as TraceableRequestConfig | undefined;
      if (!config) {
        traceRefreshSkipped({
          scope: 'auth',
          requestId,
          status,
          reason: 'missing_original_request_config',
        });

        traceRequestSummary({
          scope: 'auth',
          requestId,
          method: 'GET',
          url: '',
          status,
          outcome: 'error',
          refresh: 'skipped',
          reason: 'missing_original_request_config',
        });

        throw error;
      }

      if (config._didRetry) {
        traceRefreshSkipped({
          scope: 'auth',
          requestId: config._traceRequestId ?? requestId,
          status,
          reason: 'already_retried_once',
        });

        traceRequestSummary({
          scope: 'auth',
          requestId: config._traceRequestId ?? requestId,
          method: (config.method ?? 'GET').toUpperCase(),
          url: config.url ?? '',
          status,
          outcome: 'error',
          refresh: 'skipped',
          reason: 'already_retried_once',
        });

        throw error;
      }

      config._didRetry = true;
      const isTelemetryLeader = !refreshTelemetryInFlight;

      try {
        if (isTelemetryLeader) {
          refreshTelemetryInFlight = true;
          traceRefreshRequest({
            transport: 'bearer',
            originalRequestId: config._traceRequestId ?? requestId,
            endpoint: 'tokenManager.refreshAccessToken',
          });
        }

        const nextAccessToken = await tm.refreshAccessToken();

        if (isTelemetryLeader) {
          traceRefreshResponse({
            transport: 'bearer',
            originalRequestId: config._traceRequestId ?? requestId,
            endpoint: 'tokenManager.refreshAccessToken',
            result: 'ok',
          });
        }

        config.headers = config.headers ?? {};
        config.headers.Authorization = `Bearer ${nextAccessToken}`;

        return client.request(config);
      } catch (refreshError) {
        const refreshStatus =
          axios.isAxiosError(refreshError) && typeof refreshError.response?.status === 'number'
            ? refreshError.response.status
            : null;

        if (isTelemetryLeader && refreshStatus === 401) {
          traceRefreshSkipped({
            scope: 'auth',
            requestId: config._traceRequestId ?? requestId,
            status,
            reason: 'refresh_rejected_401',
          });
        } else if (isTelemetryLeader) {
          traceRefreshError({
            transport: 'bearer',
            originalRequestId: config._traceRequestId ?? requestId,
            endpoint: 'tokenManager.refreshAccessToken',
            message: refreshError instanceof Error ? refreshError.message : 'refresh_failed',
          });
        }

        traceRequestSummary({
          scope: 'auth',
          requestId: config._traceRequestId ?? requestId,
          method: (config.method ?? 'GET').toUpperCase(),
          url: config.url ?? '',
          status,
          outcome: 'error',
          refresh: 'failed',
        });

        // TokenManager сам делает clearTokens + onUnauthorized
        throw error;
      } finally {
        if (isTelemetryLeader) {
          // Reset the telemetry gate when the leader refresh cycle ends.
          refreshTelemetryInFlight = false;
        }
      }
    }
  );
}

