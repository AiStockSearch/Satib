import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import { ConsoleLogger } from '@/core/logger';

export type TraceableRequestConfig = InternalAxiosRequestConfig & {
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

export function traceRequestSuccess(config: TraceableRequestConfig, status: number, scope: 'auth' | 'public'): void {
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

export function traceRequestError(error: unknown, scope: 'auth' | 'public'): void {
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

  const responseData = error.response?.data;
  const devApiHint =
    __DEV__ && responseData != null && typeof responseData === 'object'
      ? {
          statusCode: (responseData as { statusCode?: unknown }).statusCode ?? null,
          error: (responseData as { error?: unknown }).error ?? null,
          message: (responseData as { message?: unknown }).message ?? null,
        }
      : null;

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
    ...(devApiHint ? { apiError: devApiHint } : {}),
  });
}

export function installHttpTracing(client: AxiosInstance, scope: 'auth' | 'public'): void {
  client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    traceRequestStart(config as TraceableRequestConfig, scope);
    return config;
  });
}

export function traceRefreshRequest(fields: Record<string, unknown>): void {
  httpTraceLogger.info('refresh.request', fields);
}

export function traceRefreshResponse(fields: Record<string, unknown>): void {
  httpTraceLogger.info('refresh.response', fields);
}

export function traceRefreshError(fields: Record<string, unknown>): void {
  httpTraceLogger.error('refresh.error', fields);
}

export function traceRefreshSkipped(fields: Record<string, unknown>): void {
  httpTraceLogger.info('refresh.skipped', fields);
}

export function traceRequestSummary(fields: Record<string, unknown>): void {
  httpTraceLogger.info('request.summary', fields);
}

