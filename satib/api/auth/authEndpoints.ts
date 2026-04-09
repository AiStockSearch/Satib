import type { AuthSessionRealm } from '@/core/auth';

const AUTH_MOBILE_PREFIX = '/auth/mobile';

/**
 * Пути из OpenAPI Auth Service (см. снимок: `dev/openapi/vendor/auth-swagger.json`).
 * Устаревшие `/auth/refresh` без realm на бэкенде отсутствуют (404).
 */
export function authRefreshPath(realm: AuthSessionRealm): string {
  // Swagger (auth service) для mobile использует единый refresh endpoint:
  // POST /serverApi/auth/mobile/refresh
  // (baseURL уже содержит `/serverApi`, поэтому здесь без префикса).
  void realm;
  return `${AUTH_MOBILE_PREFIX}/refresh`;
}

export function authLogoutPath(realm: AuthSessionRealm): string {
  // В Swagger нет `/auth/mobile/logout`; logout разделён по realm без mobile-префикса:
  // POST /serverApi/auth/site/logout и /serverApi/auth/admin/logout
  return realm === 'admin' ? '/auth/admin/logout' : '/auth/site/logout';
}

/**
 * Login / register endpoints (без realm-ветвления в контракте).
 * Пути взяты из Swagger Auth Service: dev.satib.uz/serverApi/auth/docs/swagger.json
 */
export function authStartSmsLoginPath(): string {
  return `${AUTH_MOBILE_PREFIX}/login/sms`;
}

export function authConfirmSmsLoginPath(): string {
  return `${AUTH_MOBILE_PREFIX}/login/sms/confirmation`;
}

export function authLoginByPasswordPath(): string {
  return `${AUTH_MOBILE_PREFIX}/login/password`;
}

export function authAdminLoginPath(): string {
  return `${AUTH_MOBILE_PREFIX}/adminlogin`;
}

export function authRegisterPath(): string {
  return `${AUTH_MOBILE_PREFIX}/register`;
}

export function authConfirmRegisterSmsPath(): string {
  return `${AUTH_MOBILE_PREFIX}/register/sms/confirmation`;
}
