export type RefreshableTokenManager = {
  getAccessToken(): string | null;
  refreshAccessToken(): Promise<string>;
};

type FetchLike = typeof fetch;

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
}) {
  const fetchFn = deps.fetchFn ?? fetch;
  const { tokenManager } = deps;

  return async function authenticatedFetch(
    input: RequestInfo | URL,
    init?: RequestInit
  ): Promise<Response> {
    const doRequest = async (didRetry: boolean): Promise<Response> => {
      const accessToken = tokenManager.getAccessToken();
      const baseHeaders = normalizeHeaders(init?.headers);

      const headers: Record<string, string> = {
        ...baseHeaders,
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      };

      const res = await fetchFn(input, {
        ...init,
        headers,
      });

      if (res.status !== 401) return res;
      if (didRetry) return res;

      try {
        await tokenManager.refreshAccessToken();
      } catch {
        // tokenManager уже делает clearTokens + onUnauthorized
        return res;
      }

      return doRequest(true);
    };

    return doRequest(false);
  };
}
