import { createAppLogger } from '@/core/logger/AppLogger';

describe('AppLogger taxonomy', () => {
  it('routes api.request.fail with normalized payload', () => {
    const sink = { write: jest.fn().mockResolvedValue(undefined) };
    const logger = createAppLogger({ sinks: [sink] });

    logger.logApiFail({
      method: 'GET',
      urlKey: '/ads',
      status: 500,
      durationMs: 120,
      requestId: 'r-1',
      message: 'boom',
      error: { message: 'boom' },
    });

    expect(sink.write).toHaveBeenCalledWith(
      expect.objectContaining({
        event: 'api.request.fail',
        level: 'error',
        requestId: 'r-1',
      })
    );
  });

  it('adds sessionId to every emitted record when configured', () => {
    const sink = { write: jest.fn().mockResolvedValue(undefined) };
    const logger = createAppLogger({ sinks: [sink], sessionId: 'sess-test-1' });

    logger.info('ui.runtime', { screen: 'Home' });

    expect(sink.write).toHaveBeenCalledWith(
      expect.objectContaining({
        event: 'ui.runtime',
        level: 'info',
        sessionId: 'sess-test-1',
      })
    );
  });
});
