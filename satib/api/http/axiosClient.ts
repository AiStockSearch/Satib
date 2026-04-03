import axios, { type AxiosInstance } from 'axios';
import { buildServerApiUrl, getSatibServerBaseUrl } from '@/api/config';
import { installHttpTracing } from '@/api/http/tracing';
import { tokenManager } from '@/core/auth';
import {
  installAuthRequestInterceptor,
  installAuthResponseInterceptor,
  installPublicResponseInterceptor,
} from '@/api/http/interceptors';

type CreateAxiosDeps = {
  baseUrl?: string | null;
  tokenManager?: { getAccessToken(): string | null; refreshAccessToken(): Promise<string> };
};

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
    timeout: 60_000,
  });
  installHttpTracing(client, 'auth');
  installAuthRequestInterceptor(client, { tokenManager: tm });
  installAuthResponseInterceptor(client, { tokenManager: tm });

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

  const client = axios.create({
    baseURL: buildServerApiUrl(baseUrl),
    headers: { Accept: 'application/json' },
    // Иначе «зависшие» запросы (в т.ч. SMS) не дают ни success, ни error в логах.
    timeout: 60_000,
  });
  installHttpTracing(client, 'public');
  installPublicResponseInterceptor(client);
  return client;
}

