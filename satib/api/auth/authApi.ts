import { createPublicAxiosClient } from '@/api/http/axiosClient';
import { getAuthTransport } from '@/api/config';
import { redactFields } from '@/core/logger/Logger';
import { ConsoleLogger } from '@/core/logger/ConsoleLogger';
import type { AxiosResponse } from 'axios';
import { cookieSessionManager } from '@/core/auth/CookieSessionManager';
import type {
  AdminLoginDto,
  LoginByPasswordDto,
  LoginBySmsDto,
  PasswordLoginSuccessDto,
  RefreshTokensResponseDto,
  RegisterSmsConfirmDto,
  RegisterSmsConfirmSuccessDto,
  RegistrationQueuedDto,
  RegDto,
  SmsLoginSuccessDto,
  StartSmsLoginDto,
  StartSmsOkDto,
} from '@/api/auth/auth.types';

type AuthApiDeps = {
  baseUrl?: string | null;
  logger?: { info(event: string, fields?: Record<string, unknown>): void };
};

function hasSetCookieHeader(resp: Pick<AxiosResponse, 'headers'>): boolean {
  const headers = resp.headers as Record<string, unknown> | undefined;
  if (!headers) return false;
  const v = headers['set-cookie'];
  if (Array.isArray(v)) return v.length > 0;
  return typeof v === 'string' ? v.length > 0 : false;
}

function getAxiosErrorMeta(err: unknown): {
  status?: number;
  setCookiePresent?: boolean;
  message?: string | string[];
} {
  if (!err || typeof err !== 'object') return {};
  const resp = (err as { response?: unknown }).response as
    | { status?: unknown; headers?: unknown; data?: unknown }
    | undefined;
  if (!resp || typeof resp !== 'object') return {};

  const status = typeof resp.status === 'number' ? resp.status : undefined;
  const setCookiePresent = resp.headers && typeof resp.headers === 'object' ? hasSetCookieHeader({ headers: resp.headers } as any) : undefined;
  const data = resp.data;
  const message =
    data && typeof data === 'object' && 'message' in (data as any) ? ((data as any).message as unknown) : undefined;

  return {
    status,
    setCookiePresent,
    message:
      typeof message === 'string' || (Array.isArray(message) && message.every((x) => typeof x === 'string'))
        ? (message as any)
        : undefined,
  };
}

function requireTokenPair(payload: { accessToken?: string; refreshToken?: string }, ctx: { setCookiePresent: boolean }): {
  accessToken: string;
  refreshToken: string;
} {
  const accessToken = payload.accessToken?.trim();
  const refreshToken = payload.refreshToken?.trim();
  if (!accessToken || !refreshToken) {
    // Swagger описывает httpOnly cookies, но для mobile flow нам нужны токены в body.
    // Если бэкенд отдаёт только cookies — этот контракт нужно расширить.
    throw new Error(ctx.setCookiePresent ? 'AUTH_TOKENS_MISSING_SET_COOKIE_PRESENT' : 'AUTH_TOKENS_MISSING');
  }
  return { accessToken, refreshToken };
}

export function createAuthApi(deps: AuthApiDeps = {}) {
  const http = createPublicAxiosClient({ baseUrl: deps.baseUrl });
  const authTransport = getAuthTransport();
  const logger =
    deps.logger ??
    new ConsoleLogger({
      // debug не используем; все auth-запросы логируем как info в структурированном виде
      debugEnabled: false,
      prefix: '[authApi]',
    });

  const logRequest = (event: string, fields: Record<string, unknown>) => {
    logger.info(event, redactFields(fields));
  };

  const logResponse = (event: string, fields: Record<string, unknown>) => {
    logger.info(event, redactFields(fields));
  };

  async function persistSetCookieIfNeeded(resp: Pick<AxiosResponse, 'headers'> & { config?: { baseURL?: string } }): Promise<void> {
    if (authTransport === 'bearer') return;
    const headers = resp.headers as Record<string, unknown> | undefined;
    if (!headers) return;
    const setCookie = headers['set-cookie'];
    if (!setCookie) return;
    const baseURL = resp.config?.baseURL;
    if (!baseURL) return;
    await cookieSessionManager.setFromSetCookieHeader(baseURL, setCookie as any);
  }

  async function startSmsLogin(input: StartSmsLoginDto): Promise<StartSmsOkDto> {
    logRequest('auth.start_sms_login.request', { endpoint: '/auth/login/sms', input });
    try {
      const resp = await http.post<StartSmsOkDto>('/auth/login/sms', input);
      logResponse('auth.start_sms_login.response', {
        endpoint: '/auth/login/sms',
        status: resp.status,
        setCookiePresent: hasSetCookieHeader(resp),
      });
      return resp.data;
    } catch (err) {
      logResponse('auth.start_sms_login.error', { endpoint: '/auth/login/sms', error: getAxiosErrorMeta(err) });
      throw err;
    }
  }

  async function confirmSmsLogin(input: LoginBySmsDto): Promise<SmsLoginSuccessDto & { tokens: { accessToken: string; refreshToken: string } }> {
    logRequest('auth.confirm_sms_login.request', { endpoint: '/auth/login/sms/confirmation', input });
    try {
      const resp = await http.post<SmsLoginSuccessDto>('/auth/login/sms/confirmation', input);
      await persistSetCookieIfNeeded(resp);
      logResponse('auth.confirm_sms_login.response', {
        endpoint: '/auth/login/sms/confirmation',
        status: resp.status,
        setCookiePresent: hasSetCookieHeader(resp),
        bodyKeys: resp.data && typeof resp.data === 'object' ? Object.keys(resp.data as any) : null,
      });
      if (authTransport === 'cookie') {
        // Cookie-only session mode: treat Set-Cookie as the session carrier.
        return { ...resp.data, tokens: { accessToken: 'cookie', refreshToken: 'cookie' } };
      }
      return { ...resp.data, tokens: requireTokenPair(resp.data, { setCookiePresent: hasSetCookieHeader(resp) }) };
    } catch (err) {
      logResponse('auth.confirm_sms_login.error', { endpoint: '/auth/login/sms/confirmation', error: getAxiosErrorMeta(err) });
      throw err;
    }
  }

  async function loginByPassword(input: LoginByPasswordDto): Promise<{ tokens: { accessToken: string; refreshToken: string } }> {
    logRequest('auth.login_by_password.request', { endpoint: '/auth/login/password', input });
    try {
      const resp = await http.post<PasswordLoginSuccessDto>('/auth/login/password', input);
      logResponse('auth.login_by_password.response', {
        endpoint: '/auth/login/password',
        status: resp.status,
        setCookiePresent: hasSetCookieHeader(resp),
        bodyKeys: resp.data && typeof resp.data === 'object' ? Object.keys(resp.data as any) : null,
      });
      return { tokens: requireTokenPair(resp.data, { setCookiePresent: hasSetCookieHeader(resp) }) };
    } catch (err) {
      logResponse('auth.login_by_password.error', { endpoint: '/auth/login/password', error: getAxiosErrorMeta(err) });
      throw err;
    }
  }

  async function adminLogin(input: AdminLoginDto): Promise<{ user?: unknown; tokens: { accessToken: string; refreshToken: string } }> {
    logRequest('auth.admin_login.request', { endpoint: '/auth/adminlogin', input });
    try {
      const resp = await http.post<{ user?: unknown; accessToken?: string; refreshToken?: string }>('/auth/adminlogin', input);
      logResponse('auth.admin_login.response', {
        endpoint: '/auth/adminlogin',
        status: resp.status,
        setCookiePresent: hasSetCookieHeader(resp),
        bodyKeys: resp.data && typeof resp.data === 'object' ? Object.keys(resp.data as any) : null,
      });
      return { user: resp.data.user, tokens: requireTokenPair(resp.data, { setCookiePresent: hasSetCookieHeader(resp) }) };
    } catch (err) {
      logResponse('auth.admin_login.error', { endpoint: '/auth/adminlogin', error: getAxiosErrorMeta(err) });
      throw err;
    }
  }

  async function register(input: RegDto): Promise<RegistrationQueuedDto> {
    logRequest('auth.register.request', { endpoint: '/auth/register', input });
    try {
      const resp = await http.post<RegistrationQueuedDto>('/auth/register', input);
      logResponse('auth.register.response', {
        endpoint: '/auth/register',
        status: resp.status,
        setCookiePresent: hasSetCookieHeader(resp),
        ok: (resp.data as any)?.ok,
      });
      return resp.data;
    } catch (err) {
      logResponse('auth.register.error', { endpoint: '/auth/register', error: getAxiosErrorMeta(err) });
      throw err;
    }
  }

  async function confirmRegisterSms(
    input: RegisterSmsConfirmDto
  ): Promise<RegisterSmsConfirmSuccessDto & { tokens: { accessToken: string; refreshToken: string } }> {
    logRequest('auth.confirm_register_sms.request', { endpoint: '/auth/register/sms/confirmation', input });
    try {
      const resp = await http.post<RegisterSmsConfirmSuccessDto>('/auth/register/sms/confirmation', input);
      await persistSetCookieIfNeeded(resp);
      logResponse('auth.confirm_register_sms.response', {
        endpoint: '/auth/register/sms/confirmation',
        status: resp.status,
        setCookiePresent: hasSetCookieHeader(resp),
        bodyKeys: resp.data && typeof resp.data === 'object' ? Object.keys(resp.data as any) : null,
      });
      if (authTransport === 'cookie') {
        return { ...resp.data, tokens: { accessToken: 'cookie', refreshToken: 'cookie' } };
      }
      return { ...resp.data, tokens: requireTokenPair(resp.data, { setCookiePresent: hasSetCookieHeader(resp) }) };
    } catch (err) {
      logResponse('auth.confirm_register_sms.error', { endpoint: '/auth/register/sms/confirmation', error: getAxiosErrorMeta(err) });
      throw err;
    }
  }

  async function refreshTokens(input: { refreshToken: string }): Promise<RefreshTokensResponseDto> {
    if (authTransport === 'cookie') {
      logRequest('auth.refresh.request', {
        endpoint: '/auth/refresh',
        transport: 'cookie',
      });
      // Cookie-mode refresh: refreshToken is stored in httpOnly cookie.
      try {
        const resp = await http.post<RefreshTokensResponseDto>('/auth/refresh', {});
        await persistSetCookieIfNeeded(resp);
        logResponse('auth.refresh.response', {
          endpoint: '/auth/refresh',
          transport: 'cookie',
          status: resp.status,
          setCookiePresent: hasSetCookieHeader(resp),
          bodyKeys: resp.data && typeof resp.data === 'object' ? Object.keys(resp.data as any) : null,
        });
        return resp.data;
      } catch (err) {
        logResponse('auth.refresh.error', {
          endpoint: '/auth/refresh',
          transport: 'cookie',
          error: getAxiosErrorMeta(err),
        });
        throw err;
      }
    }
    if (authTransport === 'hybrid') {
      // Hybrid: prefer refresh by refreshToken (Bearer), but allow cookie refresh fallback for web-like sessions.
      if (input.refreshToken?.trim()) {
        logRequest('auth.refresh.request', {
          endpoint: '/auth/refresh',
          transport: 'hybrid',
          mode: 'bearer',
          hasRefreshToken: true,
        });
        try {
          const resp = await http.post<RefreshTokensResponseDto>('/auth/refresh', input);
          await persistSetCookieIfNeeded(resp);
          logResponse('auth.refresh.response', {
            endpoint: '/auth/refresh',
            transport: 'hybrid',
            mode: 'bearer',
            status: resp.status,
            setCookiePresent: hasSetCookieHeader(resp),
            bodyKeys: resp.data && typeof resp.data === 'object' ? Object.keys(resp.data as any) : null,
          });
          return resp.data;
        } catch (err) {
          logResponse('auth.refresh.error', {
            endpoint: '/auth/refresh',
            transport: 'hybrid',
            mode: 'bearer',
            error: getAxiosErrorMeta(err),
          });
          throw err;
        }
      }

      logRequest('auth.refresh.request', {
        endpoint: '/auth/refresh',
        transport: 'hybrid',
        mode: 'cookie',
      });
      try {
        const resp = await http.post<RefreshTokensResponseDto>('/auth/refresh', {});
        await persistSetCookieIfNeeded(resp);
        logResponse('auth.refresh.response', {
          endpoint: '/auth/refresh',
          transport: 'hybrid',
          mode: 'cookie',
          status: resp.status,
          setCookiePresent: hasSetCookieHeader(resp),
          bodyKeys: resp.data && typeof resp.data === 'object' ? Object.keys(resp.data as any) : null,
        });
        return resp.data;
      } catch (err) {
        logResponse('auth.refresh.error', {
          endpoint: '/auth/refresh',
          transport: 'hybrid',
          mode: 'cookie',
          error: getAxiosErrorMeta(err),
        });
        throw err;
      }
    }

    logRequest('auth.refresh.request', {
      endpoint: '/auth/refresh',
      transport: 'bearer',
      hasRefreshToken: Boolean(input.refreshToken),
    });
    try {
      const resp = await http.post<RefreshTokensResponseDto>('/auth/refresh', input);
      logResponse('auth.refresh.response', {
        endpoint: '/auth/refresh',
        transport: 'bearer',
        status: resp.status,
        setCookiePresent: hasSetCookieHeader(resp),
        bodyKeys: resp.data && typeof resp.data === 'object' ? Object.keys(resp.data as any) : null,
      });
      return resp.data;
    } catch (err) {
      logResponse('auth.refresh.error', {
        endpoint: '/auth/refresh',
        transport: 'bearer',
        error: getAxiosErrorMeta(err),
      });
      throw err;
    }
  }

  async function logout(): Promise<void> {
    try {
      const resp = await http.post('/auth/logout');
      logResponse('auth.logout.response', {
        endpoint: '/auth/logout',
        status: resp.status,
        setCookiePresent: hasSetCookieHeader(resp),
      });
    } finally {
      if (authTransport === 'cookie') {
        await cookieSessionManager.clearAll();
      }
    }
  }

  return {
    startSmsLogin,
    confirmSmsLogin,
    loginByPassword,
    adminLogin,
    register,
    confirmRegisterSms,
    refreshTokens,
    logout,
  };
}

export const authApi = createAuthApi();

