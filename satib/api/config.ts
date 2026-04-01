function getEnvString(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Base URL for Satib backend, without trailing slash.
 *
 * Expected env:
 * - EXPO_PUBLIC_SATIB_SERVER_API_URL="https://dev.satib.uz"
 */
export function getSatibServerBaseUrl(value?: string | null): string | null {
  const envValue = value ?? getEnvString(process.env.EXPO_PUBLIC_SATIB_SERVER_API_URL);
  if (!envValue) return null;
  return envValue.endsWith('/') ? envValue.slice(0, -1) : envValue;
}

export function buildServerApiUrl(baseUrl: string): string {
  const normalized = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  return `${normalized}/serverApi`;
}

export type AuthTransport = 'bearer' | 'cookie' | 'hybrid';

export function getAuthTransport(value?: string | null): AuthTransport {
  const raw = (value ?? getEnvString(process.env.EXPO_PUBLIC_AUTH_TRANSPORT) ?? 'bearer').toLowerCase();
  if (raw === 'cookie') return 'cookie';
  if (raw === 'hybrid' || raw === 'bearer+cookie' || raw === 'bearer_cookie') return 'hybrid';
  return 'bearer';
}

