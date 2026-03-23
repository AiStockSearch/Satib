import { createAuthenticatedFetch } from '@/core/auth/authenticatedFetch';
import type { NormalizedSearchQuery } from '@/utils/searchFilters';

type AuthenticatedFetch = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

type CategoryFiltersApiDeps = {
  baseUrl?: string | null;
  authenticatedFetch?: AuthenticatedFetch;
};

const DEFAULT_ENDPOINT_PATH = '/api/v1/search/filters/latest';

function getBaseUrl(value?: string | null): string | null {
  const envValue = value ?? process.env.EXPO_PUBLIC_SATIB_FILTERS_API_URL;
  if (!envValue) return null;
  const trimmed = envValue.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function buildEndpoint(baseUrl: string): string {
  const normalized = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  return `${normalized}${DEFAULT_ENDPOINT_PATH}`;
}

function isNormalizedSearchQuery(value: unknown): value is NormalizedSearchQuery {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<NormalizedSearchQuery>;
  return typeof candidate.query === 'string' && typeof candidate.location === 'string';
}

export function createCategoryFiltersApi(deps: CategoryFiltersApiDeps = {}) {
  const baseUrl = getBaseUrl(deps.baseUrl);
  const resolveAuthFetch = (): AuthenticatedFetch =>
    deps.authenticatedFetch ??
    createAuthenticatedFetch({
      // Lazy require avoids pulling SecureStore-dependent runtime during tests
      // when authenticatedFetch is injected by the test.
      tokenManager: require('@/core/auth/TokenManager').tokenManager,
    });

  async function loadLatest(): Promise<NormalizedSearchQuery | null> {
    if (!baseUrl) return null;
    try {
      const response = await resolveAuthFetch()(buildEndpoint(baseUrl), { method: 'GET' });
      if (!response.ok) return null;
      const data = (await response.json()) as unknown;
      if (isNormalizedSearchQuery(data)) return data;
      if (data && typeof data === 'object' && isNormalizedSearchQuery((data as { query?: unknown }).query)) {
        return (data as { query: NormalizedSearchQuery }).query;
      }
      return null;
    } catch {
      return null;
    }
  }

  async function saveLatest(query: NormalizedSearchQuery): Promise<boolean> {
    if (!baseUrl) return false;
    try {
      const response = await resolveAuthFetch()(buildEndpoint(baseUrl), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  return {
    loadLatest,
    saveLatest,
  };
}

export const categoryFiltersApi = createCategoryFiltersApi();
