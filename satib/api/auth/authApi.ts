import { createPublicAxiosClient } from '@/api/http/axiosClient';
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
};

function requireTokenPair(payload: { accessToken?: string; refreshToken?: string }): {
  accessToken: string;
  refreshToken: string;
} {
  const accessToken = payload.accessToken?.trim();
  const refreshToken = payload.refreshToken?.trim();
  if (!accessToken || !refreshToken) {
    // Swagger описывает httpOnly cookies, но для mobile flow нам нужны токены в body.
    // Если бэкенд отдаёт только cookies — этот контракт нужно расширить.
    throw new Error('Auth tokens are missing in response body');
  }
  return { accessToken, refreshToken };
}

export function createAuthApi(deps: AuthApiDeps = {}) {
  const http = createPublicAxiosClient({ baseUrl: deps.baseUrl });

  async function startSmsLogin(input: StartSmsLoginDto): Promise<StartSmsOkDto> {
    const { data } = await http.post<StartSmsOkDto>('/auth/login/sms', input);
    return data;
  }

  async function confirmSmsLogin(input: LoginBySmsDto): Promise<SmsLoginSuccessDto & { tokens: { accessToken: string; refreshToken: string } }> {
    const { data } = await http.post<SmsLoginSuccessDto>('/auth/login/sms/confirmation', input);
    return { ...data, tokens: requireTokenPair(data) };
  }

  async function loginByPassword(input: LoginByPasswordDto): Promise<{ tokens: { accessToken: string; refreshToken: string } }> {
    const { data } = await http.post<PasswordLoginSuccessDto>('/auth/login/password', input);
    return { tokens: requireTokenPair(data) };
  }

  async function adminLogin(input: AdminLoginDto): Promise<{ user?: unknown; tokens: { accessToken: string; refreshToken: string } }> {
    const { data } = await http.post<{ user?: unknown; accessToken?: string; refreshToken?: string }>('/auth/adminlogin', input);
    return { user: data.user, tokens: requireTokenPair(data) };
  }

  async function register(input: RegDto): Promise<RegistrationQueuedDto> {
    const { data } = await http.post<RegistrationQueuedDto>('/auth/register', input);
    return data;
  }

  async function confirmRegisterSms(
    input: RegisterSmsConfirmDto
  ): Promise<RegisterSmsConfirmSuccessDto & { tokens: { accessToken: string; refreshToken: string } }> {
    const { data } = await http.post<RegisterSmsConfirmSuccessDto>('/auth/register/sms/confirmation', input);
    return { ...data, tokens: requireTokenPair(data) };
  }

  async function refreshTokens(input: { refreshToken: string }): Promise<RefreshTokensResponseDto> {
    const { data } = await http.post<RefreshTokensResponseDto>('/auth/refresh', input);
    return data;
  }

  async function logout(): Promise<void> {
    await http.post('/auth/logout');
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

