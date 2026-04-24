type QueuedRequest = {
  id: string;
  run: () => void;
};

export type OnMapReadyPipeline = {
  isMapReady: () => boolean;
  enqueuePostReadyRequest: (request: QueuedRequest) => void;
  markMapReady: () => void;
  flushPostReadyRequests: () => number;
  runPostReadyViewportSync: () => void;
  getQueueSize: () => number;
};

type CreateOnMapReadyPipelineParams = {
  onRunPostReadyViewportSync?: () => void;
};

export function createOnMapReadyPipeline(
  params: CreateOnMapReadyPipelineParams = {}
): OnMapReadyPipeline {
  let mapReady = false;
  let syncedAfterReady = false;
  const queue = new Map<string, QueuedRequest>();

  const flushPostReadyRequests = (): number => {
    if (!mapReady || queue.size === 0) {
      return 0;
    }
    const entries = [...queue.values()];
    queue.clear();
    entries.forEach((entry) => entry.run());
    return entries.length;
  };

  const runPostReadyViewportSync = () => {
    if (!mapReady || syncedAfterReady) {
      return;
    }
    syncedAfterReady = true;
    params.onRunPostReadyViewportSync?.();
  };

  return {
    isMapReady: () => mapReady,
    enqueuePostReadyRequest(request) {
      if (mapReady) {
        request.run();
        return;
      }
      queue.set(request.id, request);
    },
    markMapReady() {
      if (mapReady) {
        return;
      }
      mapReady = true;
    },
    flushPostReadyRequests,
    runPostReadyViewportSync,
    getQueueSize: () => queue.size,
  };
}
