import type { AuthSessionRealm } from '@/core/auth/authSessionRealm';
import { SECURE_STORAGE_KEYS, type ISecureStorageAdapter } from '@/core/storage/secure';

export type TokenPair = {
  accessToken: string;
  refreshToken: string;
};

export type RefreshTokensResponse = {
  accessToken: string;
  refreshToken?: string;
};

export type RefreshTokensFn = (input: { refreshToken: string }) => Promise<RefreshTokensResponse>;

export type OnUnauthorizedPayload = {
  reason: string;
};

export type OnUnauthorizedFn = (payload: OnUnauthorizedPayload) => void;

export interface ITokenManager {
  hydrateFromSecureStore(): Promise<void>;
  getAccessToken(): string | null;
  getAuthSessionRealm(): AuthSessionRealm;
  setTokens(tokens: TokenPair): Promise<void>;
  setAuthSessionRealm(realm: AuthSessionRealm): Promise<void>;
  clearTokens(reason: string): Promise<void>;
  setOnUnauthorized(fn: OnUnauthorizedFn): void;
  setRefreshTokensFn(fn: RefreshTokensFn): void;
  refreshAccessToken(): Promise<string>;
}

/**
 * TokenManager runtime:
 * - держит access/refresh в памяти (безопасно: access только в RAM)
 * - секреты хранятся через SecureStore adapter
 * - refreshAccessToken использует single-flight, чтобы параллельные 401 не вызывали шторм refresh
 * - clearTokens идемпотентно триггерит onUnauthorized ровно один раз для текущего цикла force-logout
 */
export class TokenManager implements ITokenManager {
  private accessToken: string | null = null;
  private refreshToken: string | null = null;
  private authSessionRealm: AuthSessionRealm = 'site';

  private refreshInFlightPromise: Promise<string> | null = null;

  private onUnauthorized: OnUnauthorizedFn | null = null;
  private refreshTokensFn: RefreshTokensFn | null = null;

  private didTriggerUnauthorized = false;

  constructor(private readonly secureStorage: ISecureStorageAdapter) {}

  private async delay(ms: number): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, ms));
  }

  async hydrateFromSecureStore(): Promise<void> {
    const maxAttempts = 3;
    let lastError: unknown = null;
    let accessToken: string | null = null;
    let refreshToken: string | null = null;
    let realmRaw: string | null = null;

    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      try {
        [accessToken, refreshToken, realmRaw] = await Promise.all([
          this.secureStorage.getItem(SECURE_STORAGE_KEYS.accessToken),
          this.secureStorage.getItem(SECURE_STORAGE_KEYS.refreshToken),
          this.secureStorage.getItem(SECURE_STORAGE_KEYS.authSessionRealm),
        ]);
        lastError = null;
        break;
      } catch (error) {
        lastError = error;
        if (attempt < maxAttempts) {
          await this.delay(120);
        }
      }
    }

    if (lastError) {
      throw lastError;
    }

    this.accessToken = accessToken;
    this.refreshToken = refreshToken;
    this.authSessionRealm = realmRaw === 'admin' ? 'admin' : 'site';
    this.didTriggerUnauthorized = false;
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  getAuthSessionRealm(): AuthSessionRealm {
    return this.authSessionRealm;
  }

  async setTokens(tokens: TokenPair): Promise<void> {
    this.accessToken = tokens.accessToken;
    this.refreshToken = tokens.refreshToken;
    this.didTriggerUnauthorized = false;

    // Важно: не ломаем UX логина, если SecureStore временно недоступен/сломался.
    // Токены остаются в RAM, а persist в SecureStore делаем best-effort.
    await Promise.allSettled([
      this.secureStorage.setItem(SECURE_STORAGE_KEYS.accessToken, tokens.accessToken),
      this.secureStorage.setItem(SECURE_STORAGE_KEYS.refreshToken, tokens.refreshToken),
    ]);
  }

  async setAuthSessionRealm(realm: AuthSessionRealm): Promise<void> {
    this.authSessionRealm = realm;
    await Promise.allSettled([this.secureStorage.setItem(SECURE_STORAGE_KEYS.authSessionRealm, realm)]);
  }

  async clearTokens(reason: string): Promise<void> {
    this.accessToken = null;
    this.refreshToken = null;
    this.authSessionRealm = 'site';

    await Promise.allSettled([
      this.secureStorage.removeItem(SECURE_STORAGE_KEYS.accessToken),
      this.secureStorage.removeItem(SECURE_STORAGE_KEYS.refreshToken),
      this.secureStorage.removeItem(SECURE_STORAGE_KEYS.authSessionRealm),
    ]);

    if (this.didTriggerUnauthorized) return;
    this.didTriggerUnauthorized = true;

    if (this.onUnauthorized) {
      this.onUnauthorized({ reason });
    }
  }

  setOnUnauthorized(fn: OnUnauthorizedFn): void {
    this.onUnauthorized = fn;
  }

  setRefreshTokensFn(fn: RefreshTokensFn): void {
    this.refreshTokensFn = fn;
  }

  private isTransientRefreshError(error: unknown): boolean {
    if (!error || typeof error !== 'object') return false;
    const maybeCode = 'code' in error ? (error as { code?: unknown }).code : undefined;
    const maybeIsAxiosError =
      'isAxiosError' in error ? (error as { isAxiosError?: unknown }).isAxiosError : undefined;
    const maybeResponse = 'response' in error ? (error as { response?: { status?: unknown } }).response : undefined;
    const maybeMessage = 'message' in error ? (error as { message?: unknown }).message : undefined;

    const code = typeof maybeCode === 'string' ? maybeCode : null;
    const isAxiosError = maybeIsAxiosError === true;
    const hasResponse = !!maybeResponse;
    const message = typeof maybeMessage === 'string' ? maybeMessage.toLowerCase() : '';

    if (code === 'ECONNABORTED' || code === 'ERR_NETWORK' || code === 'ETIMEDOUT') return true;
    if (isAxiosError && !hasResponse) return true;
    if (message.includes('network error') || message.includes('timeout')) return true;
    return false;
  }

  async refreshAccessToken(): Promise<string> {
    if (this.refreshInFlightPromise) return this.refreshInFlightPromise;

    const refreshToken = this.refreshToken;
    if (!refreshToken) {
      // refresh without refreshToken is a terminal auth error: clear and fail fast.
      await this.clearTokens('refresh_token_missing');
      throw new Error('Refresh token is missing');
    }

    if (!this.refreshTokensFn) {
      await this.clearTokens('refresh_not_configured');
      throw new Error('RefreshTokensFn is not configured');
    }

    const refreshTokensFn = this.refreshTokensFn;

    this.refreshInFlightPromise = (async () => {
      try {
        const result = await refreshTokensFn({ refreshToken });
        const access = typeof result.accessToken === 'string' ? result.accessToken.trim() : '';
        if (!access) {
          await this.clearTokens('refresh_missing_access_token');
          throw new Error('Refresh response missing accessToken');
        }
        const nextRefreshRaw = result.refreshToken?.trim();
        const nextRefreshToken = nextRefreshRaw && nextRefreshRaw.length > 0 ? nextRefreshRaw : refreshToken;
        if (!nextRefreshToken.trim()) {
          await this.clearTokens('refresh_missing_refresh_token');
          throw new Error('Refresh response missing refreshToken');
        }

        await this.setTokens({
          accessToken: access,
          refreshToken: nextRefreshToken.trim(),
        });

        return access;
      } catch (e) {
        if (this.isTransientRefreshError(e)) {
          throw e;
        }
        await this.clearTokens('refresh_failed');
        throw e;
      } finally {
        // гарантируем сброс single-flight после завершения promise.
        this.refreshInFlightPromise = null;
      }
    })();

    return this.refreshInFlightPromise;
  }
}

export function createTokenManager(deps: { secureStorage: ISecureStorageAdapter }): TokenManager {
  return new TokenManager(deps.secureStorage);
}
