import axios, { type AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import { buildServerApiUrl, getSatibServerBaseUrl } from '@/api/config';
import { tokenManager } from '@/core/auth/TokenManager';

type CreateAxiosDeps = {
  baseUrl?: string | null;
  tokenManager?: { getAccessToken(): string | null; refreshAccessToken(): Promise<string> };
};

type RetriableRequestConfig = InternalAxiosRequestConfig & { _didRetry?: boolean };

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

  const client = axios.create({
    baseURL: buildServerApiUrl(baseUrl),
    headers: { Accept: 'application/json' },
  });

  client.interceptors.request.use((config: RetriableRequestConfig) => {
    const accessToken = tm.getAccessToken();
    if (!accessToken) return config;
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    async (error: unknown) => {
      if (!isAxiosErrorWithStatus(error, 401)) throw error;

      const config = (error as AxiosError).config as RetriableRequestConfig | undefined;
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

  return axios.create({
    baseURL: buildServerApiUrl(baseUrl),
    headers: { Accept: 'application/json' },
  });
}

