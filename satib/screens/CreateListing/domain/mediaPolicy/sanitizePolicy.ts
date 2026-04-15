import type { MediaPolicy } from './types';

const MIN_VIDEO_MAX_COUNT = 1;
const MAX_ALLOWED_VIDEO_DURATION_SEC = 60;

function toFiniteInteger(value: number, fallback: number): number {
  if (!Number.isFinite(value)) {
    return fallback;
  }

  return Math.trunc(value);
}

export function sanitizeMediaPolicy(policy: MediaPolicy): MediaPolicy {
  const normalizedVideoMaxCount = toFiniteInteger(
    policy.constraints.video.maxCount,
    MIN_VIDEO_MAX_COUNT,
  );
  const normalizedVideoDuration = toFiniteInteger(
    policy.constraints.video.maxDurationSec,
    MAX_ALLOWED_VIDEO_DURATION_SEC,
  );

  const sanitizedVideoMaxCount = Math.max(
    MIN_VIDEO_MAX_COUNT,
    normalizedVideoMaxCount,
  );
  const sanitizedVideoDuration = Math.min(
    MAX_ALLOWED_VIDEO_DURATION_SEC,
    Math.max(0, normalizedVideoDuration),
  );

  return {
    ...policy,
    constraints: {
      ...policy.constraints,
      video: {
        ...policy.constraints.video,
        maxCount: sanitizedVideoMaxCount,
        maxDurationSec: sanitizedVideoDuration,
      },
    },
  };
}
