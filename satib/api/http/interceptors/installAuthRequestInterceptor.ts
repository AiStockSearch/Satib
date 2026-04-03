import type { AxiosInstance } from 'axios';
import type { TraceableRequestConfig } from '@/api/http/tracing';

type AuthTokenManagerLike = {
  getAccessToken(): string | null;
};

export function installAuthRequestInterceptor(
  client: AxiosInstance,
  deps: {
    tokenManager: AuthTokenManagerLike;
  }
): void {
  const { tokenManager } = deps;

  client.interceptors.request.use((config: TraceableRequestConfig) => {
    const accessToken = tokenManager.getAccessToken();
    config.headers = config.headers ?? {};

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  });
}

