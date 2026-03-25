import CookieManager from '@react-native-cookies/cookies';

export type CookieSessionManager = {
  setFromSetCookieHeader(url: string, setCookie: string | string[]): Promise<void>;
  clearAll(): Promise<void>;
};

export function createCookieSessionManager(): CookieSessionManager {
  return {
    async setFromSetCookieHeader(url: string, setCookie: string | string[]) {
      const list = Array.isArray(setCookie) ? setCookie : [setCookie];
      for (const header of list) {
        if (typeof header !== 'string' || !header.trim()) continue;
        // Persist httpOnly cookies into native cookie jar
        await CookieManager.setFromResponse(url, header);
      }
    },
    async clearAll() {
      await CookieManager.clearAll(true);
    },
  };
}

export const cookieSessionManager = createCookieSessionManager();

