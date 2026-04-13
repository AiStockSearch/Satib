import { createAppLogger } from '@/core/logger/AppLogger';

describe('AppLogger forensic mode', () => {
  it('routes sensitive payload to sensitive sink only while forensic mode is active', () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-04-13T00:00:00.000Z'));

    const normalSink = { write: jest.fn().mockResolvedValue(undefined) };
    const sensitiveSink = { write: jest.fn().mockResolvedValue(undefined) };

    const logger = createAppLogger({
      sinks: [normalSink],
      sensitiveSink,
      forensic: { enabled: true, ttlMs: 1000 },
    });

    logger.logApiStart({
      method: 'POST',
      urlKey: '/auth/login',
      body: { phone: '+7701', code: '1234' },
      sensitive: true,
    });

    expect(sensitiveSink.write).toHaveBeenCalledTimes(1);
    expect(normalSink.write).toHaveBeenCalledTimes(0);

    jest.advanceTimersByTime(1001);

    logger.logApiStart({
      method: 'POST',
      urlKey: '/auth/login',
      body: { phone: '+7701' },
      sensitive: true,
    });

    expect(sensitiveSink.write).toHaveBeenCalledTimes(1);
    expect(normalSink.write).toHaveBeenCalledTimes(1);

    jest.useRealTimers();
  });
});
