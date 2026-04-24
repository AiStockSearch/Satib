import { createOnMapReadyPipeline } from './onMapReadyPipeline';

describe('onMapReady pipeline', () => {
  it('queues requests before map ready and flushes once', () => {
    const runA = jest.fn();
    const runB = jest.fn();
    const syncViewport = jest.fn();
    const pipeline = createOnMapReadyPipeline({
      onRunPostReadyViewportSync: syncViewport,
    });

    pipeline.enqueuePostReadyRequest({ id: 'a', run: runA });
    pipeline.enqueuePostReadyRequest({ id: 'b', run: runB });
    expect(pipeline.getQueueSize()).toBe(2);

    expect(pipeline.flushPostReadyRequests()).toBe(0);

    pipeline.markMapReady();
    expect(pipeline.flushPostReadyRequests()).toBe(2);
    expect(runA).toHaveBeenCalledTimes(1);
    expect(runB).toHaveBeenCalledTimes(1);
    expect(pipeline.getQueueSize()).toBe(0);

    pipeline.runPostReadyViewportSync();
    pipeline.runPostReadyViewportSync();
    expect(syncViewport).toHaveBeenCalledTimes(1);
  });

  it('runs request immediately when map already ready', () => {
    const runNow = jest.fn();
    const pipeline = createOnMapReadyPipeline();
    pipeline.markMapReady();
    pipeline.enqueuePostReadyRequest({ id: 'x', run: runNow });
    expect(runNow).toHaveBeenCalledTimes(1);
  });
});
