import axios, { type AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import { buildServerApiUrl, getAuthTransport, getSatibServerBaseUrl } from '@/api/config';
import { tokenManager } from '@/core/auth/TokenManager';
import { authApi } from '@/api/auth/authApi';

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

  console.log('[http]', {
    event: 'request.pending',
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

  console.log('[http]', {
    event: 'request.success',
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
    console.log('[http]', {
      event: 'request.error',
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

  console.log('[http]', {
    event: 'request.error',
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
      traceRequestSuccess(response.config as TraceableRequestConfig, response.status, 'auth');
      return response;
    },
    async (error: unknown) => {
      traceRequestError(error, 'auth');
      if (!isAxiosErrorWithStatus(error, 401)) throw error;
      if (authTransport === 'cookie') {
        const config = (error as AxiosError).config as TraceableRequestConfig | undefined;
        if (!config) throw error;
        if (config._didRetry) throw error;
        config._didRetry = true;

        try {
          // Cookie-based refresh: server reads refresh cookie, sets new cookies.
          await authApi.refreshTokens({ refreshToken: '' });
          return client.request(config);
        } catch {
          // Refresh failed -> bubble up 401 to let UI/runtime sign out
          throw error;
        }
      }

      const config = (error as AxiosError).config as TraceableRequestConfig | undefined;
      if (!config) throw error;
      if (config._didRetry) throw error;

      config._didRetry = true;

      try {
        const nextAccessToken = await tm.refreshAccessToken();
        config.headers = config.headers ?? {};
        config.headers.Authorization = `Bearer ${nextAccessToken}`;
        return client.request(config);
      } catch {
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
      traceRequestSuccess(response.config as TraceableRequestConfig, response.status, 'public');
      return response;
    },
    (error: unknown) => {
      traceRequestError(error, 'public');
      return Promise.reject(error);
    }
  );
  return client;
}

