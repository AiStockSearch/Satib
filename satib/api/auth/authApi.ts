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
import { createPublicAxiosClient } from '@/api/http/axiosClient';
import { redactFields } from '@/core/logger/Logger';
import { ConsoleLogger } from '@/core/logger/ConsoleLogger';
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
} {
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
      const resp = await http.post<StartSmsOkDto>(endpoint, input);
      logResponse('auth.start_sms_login.response', {
        endpoint,
        status: resp.status,
      });
      return resp.data;
    } catch (err) {
      logResponse('auth.start_sms_login.error', { endpoint, error: getAxiosErrorMeta(err) });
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
      logResponse('auth.confirm_sms_login.error', { endpoint, error: getAxiosErrorMeta(err) });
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
      logResponse('auth.login_by_password.error', { endpoint, error: getAxiosErrorMeta(err) });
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
      logResponse('auth.admin_login.error', { endpoint, error: getAxiosErrorMeta(err) });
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
      logResponse('auth.register.error', { endpoint, error: getAxiosErrorMeta(err) });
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
      logResponse('auth.confirm_register_sms.error', { endpoint, error: getAxiosErrorMeta(err) });
      throw err;
    }
  }

  async function refreshTokens(input: { refreshToken: string }, realm: AuthSessionRealm = 'site'): Promise<RefreshTokensResponseDto> {
    const path = authRefreshPath(realm);
    logRequest('auth.refresh.request', {
      endpoint: path,
      transport: 'bearer',
      hasRefreshToken: Boolean(input.refreshToken),
    });
    try {
      const resp = await http.post<RefreshTokensResponseDto>(path, input);
      logResponse('auth.refresh.response', {
        endpoint: path,
        transport: 'bearer',
        status: resp.status,
        bodyKeys: resp.data && typeof resp.data === 'object' ? Object.keys(resp.data as any) : null,
      });
      return resp.data;
    } catch (err) {
      logResponse('auth.refresh.error', {
        endpoint: path,
        transport: 'bearer',
        error: getAxiosErrorMeta(err),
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

