import type { AxiosResponse } from 'axios';

import type { RefreshTokensResponseDto } from '@/api/auth/auth.types';

function pickNonEmptyString(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const t = value.trim();
  return t.length > 0 ? t : null;
}

function pickFromRecord(rec: Record<string, unknown>, keys: string[]): string | null {
  for (const k of keys) {
    const v = pickNonEmptyString(rec[k]);
    if (v) return v;
  }
  return null;
}

function readHeader(headers: AxiosResponse['headers'], name: string): string | null {
  if (!headers || typeof headers !== 'object') return null;
  const h = headers as { get?: (n: string) => unknown } & Record<string, unknown>;
  if (typeof h.get === 'function') {
    const v = h.get(name);
    return pickNonEmptyString(v);
  }
  const lower = name.toLowerCase();
  for (const key of Object.keys(h)) {
    if (key.toLowerCase() === lower) {
      return pickNonEmptyString(h[key]);
    }
  }
  return null;
}

/**
 * Извлекает пару токенов из ответа POST /auth/site/refresh.
 * Бэкенд может отдавать поля в разных формах (camelCase, snake_case, вложенный `tokens`/`data`),
 * либо только access в заголовке `Authorization` / `x-access-token`.
 */
export function parseRefreshTokensFromAxiosResponse(resp: AxiosResponse<unknown>): RefreshTokensResponseDto {
  const data = resp.data;

  if (data && typeof data === 'object') {
    const o = data as Record<string, unknown>;
    const accessFromRoot = pickFromRecord(o, ['accessToken', 'access_token', 'token', 'access']);
    const accessFromTokens =
      o.tokens && typeof o.tokens === 'object'
        ? pickFromRecord(o.tokens as Record<string, unknown>, ['accessToken', 'access_token', 'token', 'access'])
        : null;
    const accessFromData =
      o.data && typeof o.data === 'object'
        ? pickFromRecord(o.data as Record<string, unknown>, ['accessToken', 'access_token', 'token', 'access'])
        : null;

    const access = accessFromRoot ?? accessFromTokens ?? accessFromData;
    if (access) {
      const refreshFromRoot = pickFromRecord(o, ['refreshToken', 'refresh_token']);
      const refreshFromTokens =
        o.tokens && typeof o.tokens === 'object'
          ? pickFromRecord(o.tokens as Record<string, unknown>, ['refreshToken', 'refresh_token'])
          : null;
      const refresh = refreshFromRoot ?? refreshFromTokens ?? undefined;
      return { accessToken: access, refreshToken: refresh ?? undefined };
    }
  }

  const auth =
    readHeader(resp.headers, 'authorization') ??
    readHeader(resp.headers, 'Authorization') ??
    readHeader(resp.headers, 'x-access-token') ??
    readHeader(resp.headers, 'X-Access-Token');

  let bearer = auth ?? '';
  if (bearer.toLowerCase().startsWith('bearer ')) {
    bearer = bearer.slice('Bearer '.length).trim();
  }
  if (bearer.length > 0) {
    return { accessToken: bearer };
  }

  throw new Error('AUTH_REFRESH_MISSING_ACCESS_TOKEN');
}
