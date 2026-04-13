import type { ILogger, LoggerFields } from './Logger';
import { DEFAULT_LOGGER_FORENSIC_CONFIG, type LoggerForensicConfig } from './loggerConfig';

export type AppLogLevel = 'debug' | 'info' | 'warn' | 'error';

export type AppLogRecord = {
  ts: string;
  level: AppLogLevel;
  event: string;
  sessionId?: string;
  flowId?: string;
  screen?: string;
  requestId?: string;
  sensitiveLogged: boolean;
  fields?: LoggerFields;
  error?: {
    name?: string;
    message?: string;
    stack?: string;
  };
};

export type AppLogSink = {
  write(record: AppLogRecord): void | Promise<void>;
};

export type ApiLogBase = {
  method: string;
  urlKey: string;
  requestId?: string;
  screen?: string;
  flowId?: string;
  sensitive?: boolean;
};

export type ApiLogStartPayload = ApiLogBase & {
  params?: unknown;
  body?: unknown;
};

export type ApiLogSuccessPayload = ApiLogBase & {
  status: number;
  durationMs: number;
  response?: unknown;
};

export type ApiLogFailPayload = ApiLogBase & {
  status: number | null;
  durationMs: number;
  code?: string | null;
  message?: string;
  params?: unknown;
  body?: unknown;
  response?: unknown;
  error?: {
    name?: string;
    message?: string;
    stack?: string;
  };
};

export type UiActionPayload = {
  actionId: string;
  screen: string;
  target?: string;
  params?: unknown;
  flowId?: string;
  sensitive?: boolean;
};

export type NavTransitionPayload = {
  from?: string;
  to: string;
  trigger?: string;
  params?: unknown;
  flowId?: string;
  sensitive?: boolean;
};

export type AppErrorPayload = {
  errorKind: string;
  message?: string;
  stackShort?: string;
  context?: unknown;
  flowId?: string;
  screen?: string;
  sensitive?: boolean;
};

export type AppLogger = ILogger & {
  logUiAction(payload: UiActionPayload): void;
  logNavTransition(payload: NavTransitionPayload): void;
  logApiStart(payload: ApiLogStartPayload): void;
  logApiSuccess(payload: ApiLogSuccessPayload): void;
  logApiFail(payload: ApiLogFailPayload): void;
  logError(payload: AppErrorPayload): void;
};

export function createLoggerSinkFromILogger(logger: ILogger): AppLogSink {
  return {
    write: (record) => {
      if (record.level === 'error') {
        logger.error(record.event, record.fields);
        return;
      }
      if (record.level === 'warn') {
        logger.warn(record.event, record.fields);
        return;
      }
      if (record.level === 'debug') {
        logger.debug(record.event, record.fields);
        return;
      }
      logger.info(record.event, record.fields);
    },
  };
}

export function createAppLogger(deps: {
  sinks: AppLogSink[];
  sensitiveSink?: AppLogSink;
  forensic?: LoggerForensicConfig;
  sessionId?: string;
}): AppLogger {
  const forensicConfig = deps.forensic ?? DEFAULT_LOGGER_FORENSIC_CONFIG;
  const forensicUntil = forensicConfig.enabled ? Date.now() + forensicConfig.ttlMs : 0;

  const isForensicActive = (): boolean => Date.now() < forensicUntil;
  const sinksForRecord = (record: AppLogRecord): AppLogSink[] => {
    if (record.sensitiveLogged && deps.sensitiveSink && isForensicActive()) {
      return [deps.sensitiveSink];
    }
    return deps.sinks;
  };

  const write = (record: AppLogRecord): void => {
    const normalizedRecord: AppLogRecord = deps.sessionId
      ? { ...record, sessionId: record.sessionId ?? deps.sessionId }
      : record;
    const tasks = sinksForRecord(normalizedRecord).map((sink) =>
      Promise.resolve(sink.write(normalizedRecord))
    );
    void Promise.allSettled(tasks);
  };

  const writeLevel = (level: AppLogLevel, event: string, fields?: LoggerFields): void => {
    write({
      ts: new Date().toISOString(),
      level,
      event,
      sensitiveLogged: false,
      fields,
    });
  };

  return {
    debug: (event, fields) => writeLevel('debug', event, fields),
    info: (event, fields) => writeLevel('info', event, fields),
    warn: (event, fields) => writeLevel('warn', event, fields),
    error: (event, fields) => writeLevel('error', event, fields),

    logUiAction: (payload) => {
      write({
        ts: new Date().toISOString(),
        level: 'info',
        event: 'ui.action',
        screen: payload.screen,
        flowId: payload.flowId,
        sensitiveLogged: Boolean(payload.sensitive),
        fields: payload as unknown as LoggerFields,
      });
    },

    logNavTransition: (payload) => {
      write({
        ts: new Date().toISOString(),
        level: 'info',
        event: 'nav.transition',
        flowId: payload.flowId,
        sensitiveLogged: Boolean(payload.sensitive),
        fields: payload as unknown as LoggerFields,
      });
    },

    logApiStart: (payload) => {
      write({
        ts: new Date().toISOString(),
        level: 'info',
        event: 'api.request.start',
        requestId: payload.requestId,
        screen: payload.screen,
        flowId: payload.flowId,
        sensitiveLogged: Boolean(payload.sensitive),
        fields: payload as unknown as LoggerFields,
      });
    },

    logApiSuccess: (payload) => {
      write({
        ts: new Date().toISOString(),
        level: 'info',
        event: 'api.request.success',
        requestId: payload.requestId,
        screen: payload.screen,
        flowId: payload.flowId,
        sensitiveLogged: Boolean(payload.sensitive),
        fields: payload as unknown as LoggerFields,
      });
    },

    logApiFail: (payload) => {
      write({
        ts: new Date().toISOString(),
        level: 'error',
        event: 'api.request.fail',
        requestId: payload.requestId,
        screen: payload.screen,
        flowId: payload.flowId,
        sensitiveLogged: Boolean(payload.sensitive),
        fields: payload as unknown as LoggerFields,
        error: payload.error,
      });
    },

    logError: (payload) => {
      write({
        ts: new Date().toISOString(),
        level: 'error',
        event: 'app.error',
        screen: payload.screen,
        flowId: payload.flowId,
        sensitiveLogged: Boolean(payload.sensitive),
        fields: payload.context ? ({ context: payload.context } as LoggerFields) : undefined,
        error: {
          name: payload.errorKind,
          message: payload.message,
          stack: payload.stackShort,
        },
      });
    },
  };
}
