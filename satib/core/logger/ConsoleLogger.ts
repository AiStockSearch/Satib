import type { ILogger, LoggerFields } from './Logger';
import { redactFields } from './Logger';

export type ConsoleLoggerOptions = {
  debugEnabled?: boolean;
  redactionKeys?: readonly string[];
  prefix?: string;
};

export class ConsoleLogger implements ILogger {
  private readonly debugEnabled: boolean;
  private readonly redactionKeys: readonly string[];
  private readonly prefix: string;

  constructor(options?: ConsoleLoggerOptions) {
    this.debugEnabled = options?.debugEnabled ?? false;
    this.redactionKeys = options?.redactionKeys ?? [];
    this.prefix = options?.prefix ?? '';
  }

  debug(event: string, fields?: LoggerFields): void {
    if (!this.debugEnabled) return;
    const payload = this.buildPayload(event, fields);
    console.debug(this.prefix, payload);
  }

  info(event: string, fields?: LoggerFields): void {
    const payload = this.buildPayload(event, fields);
    console.info(this.prefix, payload);
  }

  warn(event: string, fields?: LoggerFields): void {
    const payload = this.buildPayload(event, fields);
    console.warn(this.prefix, payload);
  }

  error(event: string, fields?: LoggerFields): void {
    const payload = this.buildPayload(event, fields);
    console.error(this.prefix, payload);
  }

  private buildPayload(event: string, fields?: LoggerFields): LoggerFields {
    const redacted =
      this.redactionKeys.length > 0
        ? redactFields(fields, this.redactionKeys)
        : redactFields(fields);

    return {
      event,
      ...(redacted ?? {}),
    };
  }
}
