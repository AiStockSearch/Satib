import { createAppLogger } from '@/core/logger/AppLogger';
import { setGlobalAppLogger } from '@/core/logger/appLoggerRuntime';
import { uiLogError } from '@/core/logger/uiLog';

describe('uiLog runtime integration', () => {
  afterEach(() => {
    setGlobalAppLogger(null);
  });

  it('routes uiLogError to AppLogger sink when global app logger is set', () => {
    const sink = { write: jest.fn().mockResolvedValue(undefined) };
    const logger = createAppLogger({ sinks: [sink], sessionId: 'sess-runtime-1' });
    setGlobalAppLogger(logger);

    uiLogError('screen.runtime_crash', {
      screenName: 'Home',
      traceId: 'trace-1',
      blockName: 'HomeOffersGrid',
    });

    expect(sink.write).toHaveBeenCalledWith(
      expect.objectContaining({
        event: 'screen.runtime_crash',
        level: 'error',
        sessionId: 'sess-runtime-1',
        fields: expect.objectContaining({
          screenName: 'Home',
          traceId: 'trace-1',
          blockName: 'HomeOffersGrid',
        }),
      })
    );
  });
});
