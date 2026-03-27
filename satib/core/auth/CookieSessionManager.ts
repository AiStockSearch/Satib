import CookieManager from '@react-native-cookies/cookies';

const DEFAULT_AUTH_COOKIE_NAME_PATTERNS = [/access/i, /refresh/i, /auth/i, /session/i, /token/i, /jwt/i];

export type CookieAuthSnapshot = {
  isAuthorized: boolean;
  matchedCookieNames: string[];
  allCookieNames: string[];
};

export type CookieSessionManager = {
  setFromSetCookieHeader(url: string, setCookie: string | string[]): Promise<void>;
  getAuthSnapshot(url: string, authCookiePatterns?: RegExp[]): Promise<CookieAuthSnapshot>;
  clearAll(): Promise<void>;
};

export function createCookieSessionManager(): CookieSessionManager {
  async function getCookieNames(url: string): Promise<string[]> {
    const cookies = (await CookieManager.get(url)) as Record<string, unknown> | undefined;
    if (!cookies || typeof cookies !== 'object') return [];
    return Object.keys(cookies);
  }

  return {
    async setFromSetCookieHeader(url: string, setCookie: string | string[]) {
      const list = Array.isArray(setCookie) ? setCookie : [setCookie];
      for (const header of list) {
        if (typeof header !== 'string' || !header.trim()) continue;
        // Persist httpOnly cookies into native cookie jar
        await CookieManager.setFromResponse(url, header);
      }
    },
    async getAuthSnapshot(url: string, authCookiePatterns = DEFAULT_AUTH_COOKIE_NAME_PATTERNS) {
      const allCookieNames = await getCookieNames(url);
      const matchedCookieNames = allCookieNames.filter((name) => authCookiePatterns.some((rx) => rx.test(name)));
      return {
        isAuthorized: matchedCookieNames.length > 0,
        matchedCookieNames,
        allCookieNames,
      };
    },
    async clearAll() {
      await CookieManager.clearAll(true);
    },
  };
}

export const cookieSessionManager = createCookieSessionManager();

