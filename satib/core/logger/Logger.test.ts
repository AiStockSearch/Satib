import { ConsoleLogger } from './ConsoleLogger';
import { safeExecute, redactFields, type ILogger } from './Logger';

describe('Logger redaction', () => {
  it('redactFields redacts sensitive keys recursively', () => {
    const input = {
      accessToken: 'secret-token',
      nested: {
        refreshToken: 'rt',
        ok: true,
      },
      userId: 'u1',
    };

    const out = redactFields(input);

    expect(out?.accessToken).toBe('[REDACTED]');
    expect((out as any).nested.refreshToken).toBe('[REDACTED]');
    expect((out as any).nested.ok).toBe(true);
    expect(out?.userId).toBe('[REDACTED]');
  });
});

describe('safeExecute', () => {
  it('safeExecute logs error and returns undefined', async () => {
    const logger: ILogger = {
      debug: jest.fn(),
      info: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    };

    const res = await safeExecute(
      logger,
      async () => {
        throw new Error('boom');
      },
      { event: 'test.event', fields: { accessToken: 'token' } },
    );

    expect(res).toBeUndefined();
    expect(logger.error).toHaveBeenCalledTimes(1);
    const [event, payload] = (logger.error as jest.Mock).mock.calls[0];
    expect(event).toBe('test.event');
    expect(payload).toMatchObject({
      accessToken: 'token',
      error: { message: 'boom' },
    });
  });

  it('ConsoleLogger passes redacted fields to console', () => {
    const spy = jest.spyOn(console, 'info').mockImplementation(() => {});

    const logger = new ConsoleLogger({ redactionKeys: ['accessToken', 'refreshToken'] });
    logger.info('evt', { accessToken: 'a', other: { refreshToken: 'r' } });

    expect(spy).toHaveBeenCalledTimes(1);
    const [_prefix, payload] = spy.mock.calls[0];
    expect(payload).toMatchObject({
      event: 'evt',
      accessToken: '[REDACTED]',
    });
    expect((payload as any).other.refreshToken).toBe('[REDACTED]');

    spy.mockRestore();
  });
});

