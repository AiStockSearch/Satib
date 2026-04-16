import type { HttpErrorDto } from '@/api/auth/auth.types';
import axios from 'axios';

export type HttpErrorLike = {
  statusCode?: number;
  message?: string | string[];
  error?: string;
};

export function getHttpErrorDto(err: unknown): HttpErrorLike | null {
  if (!err || typeof err !== 'object') return null;
  const maybeResponse = (err as { response?: unknown }).response;
  if (!maybeResponse || typeof maybeResponse !== 'object') return null;
  const data = (maybeResponse as { data?: unknown }).data;
  if (!data || typeof data !== 'object') return null;

  const maybe = data as Partial<HttpErrorDto>;
  const statusCode = typeof maybe.statusCode === 'number' ? maybe.statusCode : undefined;
  const message =
    typeof maybe.message === 'string' || (Array.isArray(maybe.message) && maybe.message.every((x) => typeof x === 'string'))
      ? maybe.message
      : undefined;
  const error = typeof maybe.error === 'string' ? maybe.error : undefined;

  if (!statusCode && !message && !error) return null;
  return { statusCode, message, error };
}

export function joinHttpErrorMessage(message: string | string[] | undefined | null): string | null {
  if (!message) return null;
  if (typeof message === 'string') {
    const m = message.trim();
    return m ? m : null;
  }
  if (Array.isArray(message)) {
    const parts = message.map((x) => x.trim()).filter(Boolean);
    return parts.length ? parts.join('\n') : null;
  }
  return null;
}

export function parseRetryAfterSecondsFromMessage(message: string): number | null {
  const m = message.match(/через\s+(\d+)\s*сек/i) ?? message.match(/(\d+)\s*сек/i);
  if (!m) return null;
  const n = Number(m[1]);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export type ParsedApiError = {
  status: number | null;
  message: string;
};

/** 403 от PATCH/POST объявления с типичным текстом «заблокировано» (RU/EN). */
export function isAdBlockedApiError(status: number | null, message: string): boolean {
  if (status !== 403) return false;
  const m = message.trim().toLowerCase();
  return m.includes('заблокирован') || m.includes('blocked');
}

/** 403 auth-like ошибка с семантикой "blocked" (RU/EN). */
export function isBlockedLikeAuthError(status: number | null, message: string): boolean {
  return isAdBlockedApiError(status, message);
}

export function parseApiError(err: unknown, fallbackMessage: string): ParsedApiError {
  const dto = getHttpErrorDto(err);
  const nestedStatus =
    typeof (err as { response?: { status?: unknown } })?.response?.status === 'number'
      ? ((err as { response?: { status?: number } }).response?.status ?? null)
      : null;
  const status = dto?.statusCode ?? nestedStatus ?? null;

  const dtoMessage = joinHttpErrorMessage(dto?.message);
  const runtimeMessage = err instanceof Error ? err.message : null;
  const message = (dtoMessage ?? runtimeMessage ?? fallbackMessage).trim() || fallbackMessage;

  return {
    status,
    message,
  };
}

export type AuthUiErrorKey =
  | 'PHONE_REQUIRED'
  | 'PHONE_AND_CODE_REQUIRED'
  | 'THROTTLED'
  | 'NOT_REGISTERED'
  | 'ALREADY_REGISTERED'
  | 'INVALID_CODE'
  | 'LOCKED'
  | 'TOO_MANY_ATTEMPTS'
  | 'BLOCKED'
  | 'DELETED'
  | 'ROLE_MISSING'
  | 'TOKENS_MISSING'
  | 'UNKNOWN';

function detectAuthUiErrorKey(rawMessage: string, statusCode?: number): AuthUiErrorKey {
  const msg = rawMessage.trim();

  if (msg === 'PHONE_REQUIRED') return 'PHONE_REQUIRED';
  if (msg === 'PHONE_AND_CODE_REQUIRED') return 'PHONE_AND_CODE_REQUIRED';
  if (msg === 'AUTH_TOKENS_MISSING' || msg === 'AUTH_TOKENS_MISSING_SET_COOKIE_PRESENT') return 'TOKENS_MISSING';
  if (/tokens are missing/i.test(msg)) return 'TOKENS_MISSING';

  if (/слишком часто/i.test(msg) && /сек/i.test(msg)) return 'THROTTLED';

  if (/не зарегистрирован/i.test(msg)) return 'NOT_REGISTERED';
  if (/уже зарегистрирован/i.test(msg) || /уже существует/i.test(msg)) return 'ALREADY_REGISTERED';
  if (/неверный код/i.test(msg)) return 'INVALID_CODE';
  if (/временно заблокирован/i.test(msg)) return 'LOCKED';
  if (/слишком много попыток/i.test(msg)) return 'TOO_MANY_ATTEMPTS';
  if (/заблокирован/i.test(msg)) return 'BLOCKED';
  if (/удал[её]н/i.test(msg)) return 'DELETED';
  if (/роль/i.test(msg) && /не найдена/i.test(msg)) return 'ROLE_MISSING';

  if (statusCode === 400) return 'UNKNOWN';
  if (statusCode === 401) return 'UNKNOWN';
  if (statusCode === 409) return 'UNKNOWN';
  return 'UNKNOWN';
}

export type AuthUiErrorPresentation = 'field' | 'toast';

export function mapAuthErrorToUi(
  err: unknown,
  deps: { fallbackMessage: string; presentation: AuthUiErrorPresentation }
): { message: string; key: AuthUiErrorKey; retryAfterSeconds: number | null } {
  if (axios.isAxiosError(err)) {
    if (err.code === 'ERR_NETWORK') {
      return {
        message: 'Нет сети или сервер недоступен. Проверьте подключение и повторите.',
        key: 'UNKNOWN',
        retryAfterSeconds: null,
      };
    }
    if (err.code === 'ECONNABORTED') {
      return {
        message: 'Превышено время ожидания ответа сервера. Повторите попытку.',
        key: 'UNKNOWN',
        retryAfterSeconds: null,
      };
    }
  }

  const dto = getHttpErrorDto(err);
  const raw = joinHttpErrorMessage(dto?.message) ?? (err instanceof Error ? err.message : null) ?? deps.fallbackMessage;

  const retryAfterSeconds = parseRetryAfterSecondsFromMessage(raw);
  const key = detectAuthUiErrorKey(raw, dto?.statusCode);

  // Field vs toast is decided by caller (screen), but we can still map text here.
  switch (key) {
    case 'PHONE_REQUIRED':
      return { message: 'Введите номер телефона', key, retryAfterSeconds };
    case 'PHONE_AND_CODE_REQUIRED':
      return { message: 'Введите номер телефона и код', key, retryAfterSeconds };
    case 'NOT_REGISTERED':
      return { message: 'Номер телефона не зарегистрирован', key, retryAfterSeconds };
    case 'ALREADY_REGISTERED':
      return { message: 'Такой телефон уже зарегистрирован. Войдите через SMS-код.', key, retryAfterSeconds };
    case 'INVALID_CODE':
      return { message: 'Неверный код', key, retryAfterSeconds };
    case 'LOCKED':
      return { message: 'Аккаунт временно заблокирован, попробуйте позже', key, retryAfterSeconds };
    case 'TOO_MANY_ATTEMPTS':
      return { message: 'Слишком много попыток. Повторите позже', key, retryAfterSeconds };
    case 'THROTTLED':
      // Preserve server-provided seconds if present.
      return { message: raw, key, retryAfterSeconds };
    case 'TOKENS_MISSING':
      return {
        message:
          'Сервер не вернул accessToken/refreshToken в ответе. Проверьте контракт refresh/login и передачу refresh cookie siteRefreshToken.',
        key,
        retryAfterSeconds,
      };
    default:
      return { message: raw || deps.fallbackMessage, key, retryAfterSeconds };
  }
}

