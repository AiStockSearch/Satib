import {
  authAdminLoginPath,
  authConfirmRegisterSmsPath,
  authConfirmSmsLoginPath,
  authLoginByPasswordPath,
  authLogoutPath,
  authRefreshPath,
  authRegisterPath,
  authStartSmsLoginPath,
} from '@/api/auth/authEndpoints';
import { parseRefreshTokensFromAxiosResponse } from '@/api/auth/refreshTokensParser';
import { createPublicAxiosClient } from '@/api/http/axiosClient';
import { ConsoleLogger, redactFields } from '@/core/logger';
import axios from 'axios';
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
  AuthSessionRealm,
} from '@/api/auth/auth.types';

type AuthApiDeps = {
  baseUrl?: string | null;
  logger?: { info(event: string, fields?: Record<string, unknown>): void };
};

function getAxiosErrorMeta(err: unknown): {
  status?: number;
  message?: string | string[];
  code?: string;
} {
  if (axios.isAxiosError(err)) {
    const status = typeof err.response?.status === 'number' ? err.response.status : undefined;
    const data = err.response?.data;
    const messageFromDto =
      data && typeof data === 'object' && data !== null && 'message' in (data as any)
        ? ((data as any).message as unknown)
        : undefined;
    const messageFromDtoNorm =
      typeof messageFromDto === 'string' || (Array.isArray(messageFromDto) && messageFromDto.every((x) => typeof x === 'string'))
        ? (messageFromDto as any)
        : undefined;

    return {
      status,
      code: err.code ?? undefined,
      message: messageFromDtoNorm ?? (typeof err.message === 'string' ? err.message : undefined),
    };
  }
  if (!err || typeof err !== 'object') return {};
  const resp = (err as { response?: unknown }).response as { status?: unknown; data?: unknown } | undefined;
  if (!resp || typeof resp !== 'object') return {};

  const status = typeof resp.status === 'number' ? resp.status : undefined;
  const data = resp.data;
  const message =
    data && typeof data === 'object' && 'message' in (data as any) ? ((data as any).message as unknown) : undefined;

  return {
    status,
    message:
      typeof message === 'string' || (Array.isArray(message) && message.every((x) => typeof x === 'string'))
        ? (message as any)
        : undefined,
  };
}

/** Плоские поля для логов: вложенный `error` иногда сериализуется как `{}`. */
function formatAuthApiErrorForLog(err: unknown): Record<string, unknown> {
  const meta = getAxiosErrorMeta(err);
  const msg = meta.message;
  const errMessage =
    typeof msg === 'string'
      ? msg
      : Array.isArray(msg)
        ? msg.join(', ')
        : null;
  return {
    errKind: axios.isAxiosError(err) ? 'axios' : err instanceof Error ? 'error' : 'unknown',
    errCode: meta.code ?? null,
    errMessage,
    httpStatus: meta.status ?? null,
  };
}

/**
 * Dev может отдавать HTML/текст вместо JSON; при неверном Content-Type axios падает на JSON.parse.
 * Читаем тело как текст и сами разбираем JSON или считаем успехом (код в тексте подхватит `extractDevLoginCode`).
 */
function parseStartSmsLoginBody(raw: string): StartSmsOkDto {
  const t = raw.trim();
  if (t.startsWith('{') || t.startsWith('[')) {
    try {
      const parsed = JSON.parse(t) as unknown;
      if (parsed && typeof parsed === 'object' && 'ok' in (parsed as object)) {
        return parsed as StartSmsOkDto;
      }
      return { ok: true };
    } catch {
      const hint = t.slice(0, 2000);
      return { ok: true, message: hint };
    }
  }
  const hint = t.slice(0, 2000);
  return { ok: true, message: hint.length > 0 ? hint : undefined };
}

function requireTokenPair(payload: { accessToken?: string; refreshToken?: string }): {
  accessToken: string;
  refreshToken: string;
} {
  const accessToken = payload.accessToken?.trim();
  const refreshToken = payload.refreshToken?.trim();
  if (!accessToken || !refreshToken) {
    throw new Error('AUTH_TOKENS_MISSING');
  }
  return { accessToken, refreshToken };
}

function joinUrl(base: string, path: string): string {
  const b = base.trim().replace(/\/+$/, '');
  const p = path.trim().replace(/^\/+/, '');
  return `${b}/${p}`;
}

export function createAuthApi(deps: AuthApiDeps = {}) {
  const http = createPublicAxiosClient({ baseUrl: deps.baseUrl });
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

  async function startSmsLogin(input: StartSmsLoginDto): Promise<StartSmsOkDto> {
    const endpoint = authStartSmsLoginPath();
    logRequest('auth.start_sms_login.request', { endpoint, input });
    try {
      const resp = await http.post<string>(endpoint, input, {
        responseType: 'text',
        transformResponse: [(data) => data],
      });
      const text = typeof resp.data === 'string' ? resp.data : String(resp.data ?? '');
      const body = parseStartSmsLoginBody(text);
      const contentType =
        resp.headers && typeof (resp.headers as { 'content-type'?: string })['content-type'] === 'string'
          ? (resp.headers as { 'content-type'?: string })['content-type']
          : null;
      logResponse('auth.start_sms_login.response', {
        endpoint,
        status: resp.status,
        contentType,
        dataKind: text.trim().startsWith('{') ? 'json' : 'text_or_html',
      });
      return body;
    } catch (err) {
      logResponse('auth.start_sms_login.error', { endpoint, ...formatAuthApiErrorForLog(err) });
      throw err;
    }
  }

  async function confirmSmsLogin(input: LoginBySmsDto): Promise<SmsLoginSuccessDto & { tokens: { accessToken: string; refreshToken: string } }> {
    const endpoint = authConfirmSmsLoginPath();
    logRequest('auth.confirm_sms_login.request', { endpoint, input });
    try {
      const resp = await http.post<SmsLoginSuccessDto>(endpoint, input);
      logResponse('auth.confirm_sms_login.response', {
        endpoint,
        status: resp.status,
        bodyKeys: resp.data && typeof resp.data === 'object' ? Object.keys(resp.data as any) : null,
      });
      return { ...resp.data, tokens: requireTokenPair(resp.data) };
    } catch (err) {
      logResponse('auth.confirm_sms_login.error', { endpoint, ...formatAuthApiErrorForLog(err) });
      throw err;
    }
  }

  async function loginByPassword(input: LoginByPasswordDto): Promise<{ tokens: { accessToken: string; refreshToken: string } }> {
    const endpoint = authLoginByPasswordPath();
    logRequest('auth.login_by_password.request', { endpoint, input });
    try {
      const resp = await http.post<PasswordLoginSuccessDto>(endpoint, input);
      logResponse('auth.login_by_password.response', {
        endpoint,
        status: resp.status,
        bodyKeys: resp.data && typeof resp.data === 'object' ? Object.keys(resp.data as any) : null,
      });
      return { tokens: requireTokenPair(resp.data) };
    } catch (err) {
      logResponse('auth.login_by_password.error', { endpoint, ...formatAuthApiErrorForLog(err) });
      throw err;
    }
  }

  async function adminLogin(input: AdminLoginDto): Promise<{ user?: unknown; tokens: { accessToken: string; refreshToken: string } }> {
    const endpoint = authAdminLoginPath();
    logRequest('auth.admin_login.request', { endpoint, input });
    try {
      const resp = await http.post<{ user?: unknown; accessToken?: string; refreshToken?: string }>(endpoint, input);
      logResponse('auth.admin_login.response', {
        endpoint,
        status: resp.status,
        bodyKeys: resp.data && typeof resp.data === 'object' ? Object.keys(resp.data as any) : null,
      });
      return { user: resp.data.user, tokens: requireTokenPair(resp.data) };
    } catch (err) {
      logResponse('auth.admin_login.error', { endpoint, ...formatAuthApiErrorForLog(err) });
      throw err;
    }
  }

  async function register(input: RegDto): Promise<RegistrationQueuedDto> {
    const endpoint = authRegisterPath();
    logRequest('auth.register.request', { endpoint, input });
    try {
      const resp = await http.post<RegistrationQueuedDto>(endpoint, input);
      logResponse('auth.register.response', {
        endpoint,
        status: resp.status,
        ok: (resp.data as any)?.ok,
      });
      return resp.data;
    } catch (err) {
      logResponse('auth.register.error', { endpoint, ...formatAuthApiErrorForLog(err) });
      throw err;
    }
  }

  async function confirmRegisterSms(
    input: RegisterSmsConfirmDto
  ): Promise<RegisterSmsConfirmSuccessDto & { tokens: { accessToken: string; refreshToken: string } }> {
    const endpoint = authConfirmRegisterSmsPath();
    logRequest('auth.confirm_register_sms.request', { endpoint, input });
    try {
      const resp = await http.post<RegisterSmsConfirmSuccessDto>(endpoint, input);
      logResponse('auth.confirm_register_sms.response', {
        endpoint,
        status: resp.status,
        bodyKeys: resp.data && typeof resp.data === 'object' ? Object.keys(resp.data as any) : null,
      });
      return { ...resp.data, tokens: requireTokenPair(resp.data) };
    } catch (err) {
      logResponse('auth.confirm_register_sms.error', { endpoint, ...formatAuthApiErrorForLog(err) });
      throw err;
    }
  }

  async function refreshTokens(
    input: { refreshToken: string },
    realm: AuthSessionRealm = 'site'
  ): Promise<RefreshTokensResponseDto> {
    const path = authRefreshPath(realm);
    const refreshToken = input.refreshToken?.trim() ?? '';
    // Satib mobile: refresh endpoint читает refreshToken из cookie `siteRefreshToken` (не из body).
    if (!refreshToken) {
      throw new Error('AUTH_REFRESH_TOKEN_REQUIRED');
    }

    logRequest('auth.refresh.request', {
      endpoint: path,
      transport: 'cookie',
      hasRefreshToken: true,
    });
    try {
      // В RN axios (XHR) может выкидывать `Cookie` заголовок, поэтому refresh делаем через fetch.
      // Бэкенд ожидает `req.cookies.siteRefreshToken`.
      const base = String(http.defaults.baseURL ?? '').trim();
      if (!base) {
        throw new Error('AUTH_BASE_URL_MISSING');
      }
      const fullUrl = joinUrl(base, path);

      const res = await fetch(fullUrl, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Cookie: `siteRefreshToken=${refreshToken}`,
        },
        // backend не читает body для refresh, но некоторые прокси требуют валидный JSON
        body: '{}',
      });

      const text = await res.text();
      let data: unknown = null;
      if (text.trim().length > 0) {
        try {
          data = JSON.parse(text);
        } catch {
          data = text;
        }
      }

      // Переиспользуем парсер, имитируя AxiosResponse shape.
      const parsed = parseRefreshTokensFromAxiosResponse({
        data,
        headers: {},
      } as any);

      logResponse('auth.refresh.response', {
        endpoint: path,
        transport: 'cookie',
        status: res.status,
        hasAccessToken: Boolean(parsed.accessToken),
      });
      return parsed;
    } catch (err) {
      logResponse('auth.refresh.error', {
        endpoint: path,
        transport: 'cookie',
        ...(err instanceof Error && err.message.startsWith('AUTH_')
          ? { authParseError: err.message }
          : formatAuthApiErrorForLog(err)),
      });
      throw err;
    }
  }

  async function logout(realm: AuthSessionRealm = 'site'): Promise<void> {
    const path = authLogoutPath(realm);
    const resp = await http.post(path);
    logResponse('auth.logout.response', {
      endpoint: path,
      status: resp.status,
    });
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

