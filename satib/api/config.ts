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

export type AuthTransport = 'bearer';

export function getAuthTransport(value?: string | null): AuthTransport {
  void value;
  return 'bearer';
}

/**
 * Satib API contract version.
 * Some endpoints use string version (tree), others expect number.
 */
export const SATIB_API_VERSION_TREE = '24';
export const SATIB_API_VERSION_BY_ID = 24;

/**
 * Нормализация locale для query-параметров Satib API (как в рабочих curl: `locale=ru`).
 */
export function normalizeSatibApiLocale(locale: string | null | undefined): string {
  const raw = typeof locale === 'string' ? locale.trim() : '';
  if (!raw) return 'ru';
  const primary = raw.split(/[-_]/)[0] ?? raw;
  return primary.toLowerCase();
}

/**
 * Нормализация market для query-параметров (бэк в ответе часто отдаёт `market` в нижнем регистре).
 */
export function normalizeSatibApiMarket(market: string | null | undefined): string {
  const raw = typeof market === 'string' ? market.trim() : '';
  if (!raw) return 'uz';
  return raw.toLowerCase();
}

