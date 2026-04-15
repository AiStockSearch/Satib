import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import {
  ConsoleLogger,
  createAppLogger,
  createLoggerSinkFromILogger,
  type AppLogger,
} from '@/core/logger';
import {
  resolveHttpLogPayloadMode,
  type HttpLogPayloadMode,
  type HttpLogPayloadPolicy,
} from '@/api/http/logPayloadPolicy';

export type TraceableRequestConfig = InternalAxiosRequestConfig & {
  _didRetry?: boolean;
  _traceStartedAt?: number;
  _traceRequestId?: number;
};

let requestSeq = 0;
const consoleLogger = new ConsoleLogger({
  debugEnabled: __DEV__,
  prefix: '[http]',
});
const httpTraceLogger: AppLogger = createAppLogger({
  sinks: [createLoggerSinkFromILogger(consoleLogger)],
});

function nextRequestId(): number {
  requestSeq += 1;
  return requestSeq;
}

function pickPayloadByMode(mode: HttpLogPayloadMode, data: unknown): unknown {
  if (mode === 'none') return undefined;
  if (mode === 'full') return data;
  if (data == null || typeof data !== 'object') return data;
  if (Array.isArray(data)) return `[array:${data.length}]`;
  const result: Record<string, unknown> = {};
  for (const key of Object.keys(data as Record<string, unknown>).slice(0, 10)) {
    result[key] = '[present]';
  }
  return result;
}

function traceRequestStart(
  config: TraceableRequestConfig,
  scope: 'auth' | 'public',
  logger: AppLogger = httpTraceLogger,
  payloadPolicy?: HttpLogPayloadPolicy
): void {
  const requestId = nextRequestId();
  const startedAt = Date.now();
  const method = (config.method ?? 'GET').toUpperCase();
  const baseUrl = config.baseURL ?? '';
  const url = config.url ?? '';
  const fullUrl = `${baseUrl}${url}`;

  config._traceRequestId = requestId;
  config._traceStartedAt = startedAt;

  const payloadMode = resolveHttpLogPayloadMode(url, payloadPolicy);

  logger.logApiStart({
    method,
    urlKey: url,
    requestId: String(requestId),
    sensitive: payloadMode === 'full',
    params: pickPayloadByMode(payloadMode, config.params),
    body: pickPayloadByMode(payloadMode, config.data),
  });

  logger.info('request.pending', {
    scope,
    requestId,
    method,
    url,
    fullUrl,
    pending: true,
  });
}

export function traceRequestSuccess(
  config: TraceableRequestConfig,
  status: number,
  scope: 'auth' | 'public',
  logger: AppLogger = httpTraceLogger
): void {
  const endedAt = Date.now();
  const startedAt = config._traceStartedAt ?? endedAt;
  const durationMs = endedAt - startedAt;
  const method = (config.method ?? 'GET').toUpperCase();
  const baseUrl = config.baseURL ?? '';
  const url = config.url ?? '';
  const fullUrl = `${baseUrl}${url}`;

  logger.logApiSuccess({
    method,
    urlKey: url,
    requestId: config._traceRequestId ? String(config._traceRequestId) : undefined,
    status,
    durationMs,
  });

  logger.info('request.success', {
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

export function traceRequestError(
  error: unknown,
  scope: 'auth' | 'public',
  logger: AppLogger = httpTraceLogger
): void {
  if (!axios.isAxiosError(error)) {
    logger.logApiFail({
      method: 'GET',
      urlKey: 'unknown',
      status: null,
      durationMs: 0,
      message: 'Unknown non-axios error',
    });
    logger.error('request.error', {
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

  const isExpectedClientError = status != null && status >= 400 && status < 500;
  const apiFailFields = {
    method,
    urlKey: url,
    requestId: config?._traceRequestId ? String(config._traceRequestId) : undefined,
    status,
    durationMs,
    code: error.code ?? null,
    message: error.message,
    response: devApiHint ?? undefined,
    // Avoid noisy stack dumps for predictable HTTP failures in mobile console.
    error: {
      name: error.name,
      message: error.message,
    },
    sensitive: true,
  };

  if (isExpectedClientError) {
    logger.warn('api.request.fail', apiFailFields);
  } else {
    logger.logApiFail(apiFailFields);
  }

  const requestErrorFields = {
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
  };

  if (isExpectedClientError) {
    logger.warn('request.error', requestErrorFields);
  } else {
    logger.error('request.error', requestErrorFields);
  }
}

export function installHttpTracing(
  client: AxiosInstance,
  scope: 'auth' | 'public',
  deps?: { logger?: AppLogger; payloadPolicy?: HttpLogPayloadPolicy }
): void {
  client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    traceRequestStart(
      config as TraceableRequestConfig,
      scope,
      deps?.logger ?? httpTraceLogger,
      deps?.payloadPolicy
    );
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
