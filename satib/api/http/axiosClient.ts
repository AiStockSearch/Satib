import axios, { type AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import { buildServerApiUrl, getAuthTransport, getSatibServerBaseUrl } from '@/api/config';
import { tokenManager } from '@/core/auth/TokenManager';
import { authApi } from '@/api/auth/authApi';
import { ConsoleLogger } from '@/core/logger/ConsoleLogger';

type CreateAxiosDeps = {
  baseUrl?: string | null;
  tokenManager?: { getAccessToken(): string | null; refreshAccessToken(): Promise<string> };
};

type TraceableRequestConfig = InternalAxiosRequestConfig & {
  _didRetry?: boolean;
  _traceStartedAt?: number;
  _traceRequestId?: number;
};

let requestSeq = 0;
const httpTraceLogger = new ConsoleLogger({
  debugEnabled: __DEV__,
  prefix: '[http]',
});

function nextRequestId(): number {
  requestSeq += 1;
  return requestSeq;
}

function traceRequestStart(config: TraceableRequestConfig, scope: 'auth' | 'public'): void {
  const requestId = nextRequestId();
  const startedAt = Date.now();
  const method = (config.method ?? 'GET').toUpperCase();
  const baseUrl = config.baseURL ?? '';
  const url = config.url ?? '';
  const fullUrl = `${baseUrl}${url}`;

  config._traceRequestId = requestId;
  config._traceStartedAt = startedAt;

  httpTraceLogger.info('request.pending', {
    scope,
    requestId,
    method,
    url,
    fullUrl,
    pending: true,
  });
}

function traceRequestSuccess(config: TraceableRequestConfig, status: number, scope: 'auth' | 'public'): void {
  const endedAt = Date.now();
  const startedAt = config._traceStartedAt ?? endedAt;
  const durationMs = endedAt - startedAt;
  const method = (config.method ?? 'GET').toUpperCase();
  const baseUrl = config.baseURL ?? '';
  const url = config.url ?? '';
  const fullUrl = `${baseUrl}${url}`;

  httpTraceLogger.info('request.success', {
    scope,
    requestId: config._traceRequestId ?? null,
    method,
    url,
    fullUrl,
    status,
    durationMs,
    pending: false,
  });
}

function traceRequestError(error: unknown, scope: 'auth' | 'public'): void {
  if (!axios.isAxiosError(error)) {
    httpTraceLogger.error('request.error', {
      scope,
      requestId: null,
      status: null,
      durationMs: null,
      message: 'Unknown non-axios error',
      pending: false,
    });
    return;
  }

  const config = error.config as TraceableRequestConfig | undefined;
  const endedAt = Date.now();
  const startedAt = config?._traceStartedAt ?? endedAt;
  const durationMs = endedAt - startedAt;
  const method = (config?.method ?? 'GET').toUpperCase();
  const baseUrl = config?.baseURL ?? '';
  const url = config?.url ?? '';
  const fullUrl = `${baseUrl}${url}`;
  const status = error.response?.status ?? null;

  httpTraceLogger.error('request.error', {
    scope,
    requestId: config?._traceRequestId ?? null,
    method,
    url,
    fullUrl,
    status,
    code: error.code ?? null,
    message: error.message,
    durationMs,
    pending: false,
  });
}

function installHttpTracing(client: AxiosInstance, scope: 'auth' | 'public'): void {
  client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    traceRequestStart(config as TraceableRequestConfig, scope);
    return config;
  });
}

function traceRefreshRequest(fields: Record<string, unknown>): void {
  httpTraceLogger.info('refresh.request', fields);
}

function traceRefreshResponse(fields: Record<string, unknown>): void {
  httpTraceLogger.info('refresh.response', fields);
}

function traceRefreshError(fields: Record<string, unknown>): void {
  httpTraceLogger.error('refresh.error', fields);
}

function traceRefreshSkipped(fields: Record<string, unknown>): void {
  httpTraceLogger.info('refresh.skipped', fields);
}

function traceRequestSummary(fields: Record<string, unknown>): void {
  httpTraceLogger.info('request.summary', fields);
}

function isAxiosErrorWithStatus(error: unknown, status: number): error is AxiosError {
  return axios.isAxiosError(error) && error.response?.status === status;
}

/**
 * Authenticated axios client:
 * - adds Bearer access token (from TokenManager RAM cache)
 * - on 401: refreshAccessToken (single-flight in TokenManager) and retries once
 */
export function createAuthenticatedAxiosClient(deps: CreateAxiosDeps = {}): AxiosInstance {
  const baseUrl = getSatibServerBaseUrl(deps.baseUrl);
  if (!baseUrl) {
    throw new Error('EXPO_PUBLIC_SATIB_SERVER_API_URL is missing');
  }

  const tm = deps.tokenManager ?? tokenManager;
  const authTransport = getAuthTransport();

  const client = axios.create({
    baseURL: buildServerApiUrl(baseUrl),
    headers: { Accept: 'application/json' },
    withCredentials: authTransport === 'cookie',
  });
  installHttpTracing(client, 'auth');

  client.interceptors.request.use((config: TraceableRequestConfig) => {
    if (authTransport === 'cookie') return config;
    const accessToken = tm.getAccessToken();
    if (!accessToken) return config;
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
  });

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
      if (authTransport === 'cookie') {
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

        try {
          traceRefreshRequest({
            transport: 'cookie',
            originalRequestId: config._traceRequestId ?? requestId,
            endpoint: '/auth/refresh',
          });
          // Cookie-based refresh: server reads refresh cookie, sets new cookies.
          await authApi.refreshTokens({ refreshToken: '' });
          traceRefreshResponse({
            transport: 'cookie',
            originalRequestId: config._traceRequestId ?? requestId,
            endpoint: '/auth/refresh',
            result: 'ok',
          });
          return client.request(config);
        } catch (refreshError) {
          traceRefreshError({
            transport: 'cookie',
            originalRequestId: config._traceRequestId ?? requestId,
            endpoint: '/auth/refresh',
            message: refreshError instanceof Error ? refreshError.message : 'refresh_failed',
          });
          traceRequestSummary({
            scope: 'auth',
            requestId: config._traceRequestId ?? requestId,
            method: (config.method ?? 'GET').toUpperCase(),
            url: config.url ?? '',
            status,
            outcome: 'error',
            refresh: 'failed',
          });
          // Refresh failed -> bubble up 401 to let UI/runtime sign out
          throw error;
        }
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

      try {
        traceRefreshRequest({
          transport: 'bearer',
          originalRequestId: config._traceRequestId ?? requestId,
          endpoint: 'tokenManager.refreshAccessToken',
        });
        const nextAccessToken = await tm.refreshAccessToken();
        traceRefreshResponse({
          transport: 'bearer',
          originalRequestId: config._traceRequestId ?? requestId,
          endpoint: 'tokenManager.refreshAccessToken',
          result: 'ok',
        });
        config.headers = config.headers ?? {};
        config.headers.Authorization = `Bearer ${nextAccessToken}`;
        return client.request(config);
      } catch (refreshError) {
        traceRefreshError({
          transport: 'bearer',
          originalRequestId: config._traceRequestId ?? requestId,
          endpoint: 'tokenManager.refreshAccessToken',
          message: refreshError instanceof Error ? refreshError.message : 'refresh_failed',
        });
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
      }
    }
  );

  return client;
}

/**
 * "Raw" axios client (no auth interceptors). Use for login/refresh endpoints
 * to avoid infinite loops (401 → refresh → 401 → ...).
 */
export function createPublicAxiosClient(deps: Omit<CreateAxiosDeps, 'tokenManager'> = {}): AxiosInstance {
  const baseUrl = getSatibServerBaseUrl(deps.baseUrl);
  if (!baseUrl) {
    throw new Error('EXPO_PUBLIC_SATIB_SERVER_API_URL is missing');
  }

  const authTransport = getAuthTransport();
  const client = axios.create({
    baseURL: buildServerApiUrl(baseUrl),
    headers: { Accept: 'application/json' },
    withCredentials: authTransport === 'cookie',
  });
  installHttpTracing(client, 'public');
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
  return client;
}

