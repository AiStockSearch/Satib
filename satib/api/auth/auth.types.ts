export type { AuthSessionRealm } from '@/core/auth';

export type HttpErrorDto = {
  statusCode: number;
  message: string | string[];
  error: string;
};

export type StartSmsLoginDto = {
  phone: string;
  lang?: 'uz' | 'ru' | 'en' | 'tj';
};

export type StartSmsOkDto = {
  ok: boolean;
  /** Текст/HTML от dev или сообщение бэка — для `extractDevLoginCode` на экране подтверждения */
  message?: string;
};

export type LoginBySmsDto = {
  phone: string;
  code: string; // 4 digits
};

export type LoginByPasswordDto = {
  phone: string;
  password: string;
};

export type AdminLoginDto = {
  email: string;
  password: string;
};

export type AuthUserDto = {
  id: string;
  phone?: string;
  email?: string;
  role: string;
};

export type SmsLoginSuccessDto = {
  user: AuthUserDto;
  accessToken?: string;
  refreshToken?: string;
};

export type PasswordLoginSuccessDto = {
  user?: AuthUserDto;
  accessToken?: string;
  refreshToken?: string;
};

export type RefreshTokensResponseDto = {
  accessToken: string;
  refreshToken?: string;
};

export type RegDto = {
  phone: string;
  lang?: 'uz' | 'ru' | 'en' | 'tj';
  password?: string;
};

export type RegistrationQueuedDto = {
  ok: boolean;
  message: string;
};

export type RegisterSmsConfirmDto = {
  phone: string;
  code: string; // 4 digits
};

export type RegisterSmsConfirmSuccessDto = {
  message?: string;
  user?: AuthUserDto;
  accessToken?: string;
  refreshToken?: string;
};

