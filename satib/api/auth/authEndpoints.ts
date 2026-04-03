import type { AuthSessionRealm } from '@/core/auth/authSessionRealm';

/**
 * Пути из OpenAPI Auth Service (dev.satib.uz/serverApi/auth/docs/swagger.json).
 * Устаревшие /auth/refresh и /auth/logout на бэкенде отсутствуют (404).
 */
export function authRefreshPath(realm: AuthSessionRealm): string {
  return realm === 'admin' ? '/auth/admin/refresh' : '/auth/site/refresh';
}

export function authLogoutPath(realm: AuthSessionRealm): string {
  return realm === 'admin' ? '/auth/admin/logout' : '/auth/site/logout';
}

/**
 * Login / register endpoints (без realm-ветвления в контракте).
 * Пути взяты из Swagger Auth Service: dev.satib.uz/serverApi/auth/docs/swagger.json
 */
export function authStartSmsLoginPath(): string {
  return '/auth/login/sms';
}

export function authConfirmSmsLoginPath(): string {
  return '/auth/login/sms/confirmation';
}

export function authLoginByPasswordPath(): string {
  return '/auth/login/password';
}

export function authAdminLoginPath(): string {
  return '/auth/adminlogin';
}

export function authRegisterPath(): string {
  return '/auth/register';
}

export function authConfirmRegisterSmsPath(): string {
  return '/auth/register/sms/confirmation';
}
