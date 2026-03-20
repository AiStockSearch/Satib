export type LoggerFields = Record<string, unknown>;

export interface ILogger {
  debug(event: string, fields?: LoggerFields): void;
  info(event: string, fields?: LoggerFields): void;
  warn(event: string, fields?: LoggerFields): void;
  error(event: string, fields?: LoggerFields): void;
}

const DEFAULT_REDACTION_KEYS = [
  'accessToken',
  'refreshToken',
  'token',
  'authorization',
  'Authorization',
  'password',
  'pin',
  'deviceFingerprint',
  'fgp',
  'userId',
  'userName',
  'username',
  'email',
  'secret',
] as const;

export type RedactionKey = (typeof DEFAULT_REDACTION_KEYS)[number];

export function redactFields(
  fields: LoggerFields | undefined,
  redactionKeys: readonly string[] = DEFAULT_REDACTION_KEYS
): LoggerFields | undefined {
  if (!fields) return undefined;

  const redactionKeySet = new Set(redactionKeys);
  const REDACTED = '[REDACTED]';

  const walk = (value: unknown, depth: number): unknown => {
    if (depth > 5) return value;

    if (value == null) return value;
    if (typeof value !== 'object') return value;

    if (Array.isArray(value)) {
      return value.map((item) => walk(item, depth + 1));
    }

    const obj = value as Record<string, unknown>;
    const out: Record<string, unknown> = {};

    for (const [k, v] of Object.entries(obj)) {
      if (redactionKeySet.has(k)) {
        out[k] = REDACTED;
        continue;
      }
      out[k] = walk(v, depth + 1);
    }

    return out;
  };

  const out = walk(fields, 0) as LoggerFields;
  return out;
}

export type SafeExecuteContext = {
  event: string;
  fields?: LoggerFields;
};

export async function safeExecute<T>(
  logger: ILogger,
  fn: () => Promise<T>,
  ctx: SafeExecuteContext
): Promise<T | undefined> {
  try {
    return await fn();
  } catch (err) {
    const error = err as unknown as { name?: string; message?: string };
    logger.error(ctx.event, {
      ...ctx.fields,
      error: {
        name: error?.name ?? 'Error',
        message: error?.message ?? 'Unknown error',
      },
    });
    return undefined;
  }
}
