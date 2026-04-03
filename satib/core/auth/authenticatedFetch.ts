import { ConsoleLogger } from '@/core/logger';

export type RefreshableTokenManager = {
  getAccessToken(): string | null;
  refreshAccessToken(): Promise<string>;
};

type FetchLike = typeof fetch;
let fetchRequestSeq = 0;
const fetchTraceLogger = new ConsoleLogger({
  debugEnabled: __DEV__,
  prefix: '[fetch]',
});

function nextFetchRequestId(): number {
  fetchRequestSeq += 1;
  return fetchRequestSeq;
}

function normalizeHeaders(initHeaders: RequestInit['headers'] | undefined): Record<string, string> {
  if (!initHeaders) return {};

  if (initHeaders instanceof Headers) {
    const out: Record<string, string> = {};
    initHeaders.forEach((value, key) => {
      out[key] = value;
    });
    return out;
  }

  if (Array.isArray(initHeaders)) {
    return initHeaders.reduce<Record<string, string>>((acc, [key, value]) => {
      acc[key] = value;
      return acc;
    }, {});
  }

  return initHeaders as Record<string, string>;
}

export function createAuthenticatedFetch(deps: {
  tokenManager: RefreshableTokenManager;
  fetchFn?: FetchLike;
  baseUrl?: string | null;
}) {
  const fetchFn = deps.fetchFn ?? fetch;
  const { tokenManager } = deps;
  void deps.baseUrl;

  return async function authenticatedFetch(
    input: RequestInfo | URL,
    init?: RequestInit
  ): Promise<Response> {
    const requestId = nextFetchRequestId();
    const startedAt = Date.now();
    const method = (init?.method ?? 'GET').toUpperCase();
    const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : String(input);

    fetchTraceLogger.info('request.pending', {
      requestId,
      method,
      url,
      pending: true,
    });

    const doRequest = async (didRetry: boolean): Promise<Response> => {
      const accessToken = tokenManager.getAccessToken();
      const baseHeaders = normalizeHeaders(init?.headers);

      const headers: Record<string, string> = {
        ...baseHeaders,
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      };

      let res: Response;
      try {
        res = await fetchFn(input, {
          ...init,
          headers,
        });
      } catch (error) {
        const durationMs = Date.now() - startedAt;
        fetchTraceLogger.error('request.error', {
          requestId,
          method,
          url,
          status: null,
          durationMs,
          pending: false,
          message: error instanceof Error ? error.message : 'Unknown fetch error',
        });
        throw error;
      }

      const durationMs = Date.now() - startedAt;
      fetchTraceLogger.info('request.response', {
        requestId,
        method,
        url,
        status: res.status,
        durationMs,
        pending: false,
        didRetry,
      });

      if (res.status !== 401) return res;
      if (didRetry) return res;

      const tryRefresh = async (): Promise<boolean> => {
        try {
          await tokenManager.refreshAccessToken();
          return true;
        } catch {
          return false;
        }
      };

      const refreshed = await tryRefresh();
      if (!refreshed) return res;

      return doRequest(true);
    };

    return doRequest(false);
  };
}
