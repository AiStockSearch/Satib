import { withLayerTelemetry } from '../resolve/pipeline/interceptors';
import type { LayerContext } from '../resolve/pipeline/types';

describe('withLayerTelemetry', () => {
  it('skips non-fallback layer when signal is already aborted', async () => {
    const abortController = new AbortController();
    abortController.abort();
    const inner = jest.fn(async () => 'hit');
    const wrapped = withLayerTelemetry('osm', inner);

    const context: LayerContext = Object.freeze({
      abortSignal: abortController.signal,
      logger: {
        info: jest.fn(),
        warn: jest.fn(),
      },
    });

    const result = await wrapped({ startedAtMs: Date.now() }, context);
    expect(result).toBeNull();
    expect(inner).not.toHaveBeenCalled();
  });

  it('logs success payload and returns result', async () => {
    const info = jest.fn();
    const wrapped = withLayerTelemetry('fallback', async () => 'ok');
    const context: LayerContext = Object.freeze({
      correlationId: 'cid-1',
      logger: { info, warn: jest.fn() },
    });

    const result = await wrapped({ startedAtMs: Date.now() - 5 }, context);
    expect(result).toBe('ok');
    expect(info).toHaveBeenCalledWith(
      'locationKit.reverse.layer',
      expect.objectContaining({
        layer: 'fallback',
        hit: true,
        correlationId: 'cid-1',
      }),
    );
  });

  it('swallows thrown errors, reports warn and returns null', async () => {
    const warn = jest.fn();
    const wrapped = withLayerTelemetry('local_heuristic', async () => {
      throw new Error('boom');
    });
    const context: LayerContext = Object.freeze({
      correlationId: 'cid-2',
      logger: { info: jest.fn(), warn },
    });

    const result = await wrapped({ startedAtMs: Date.now() - 10 }, context);
    expect(result).toBeNull();
    expect(warn).toHaveBeenCalledWith(
      'locationKit.reverse.layer_error',
      expect.objectContaining({
        layer: 'local_heuristic',
        correlationId: 'cid-2',
      }),
    );
  });
});
