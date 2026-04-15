import type { MediaRule } from '../types';

const VIDEO_MAX_COUNT = 1;
const VIDEO_MAX_DURATION_SEC = 60;

export const videoLimitsRule: MediaRule = (policy) => ({
  ...policy,
  constraints: {
    ...policy.constraints,
    video: {
      ...policy.constraints.video,
      maxCount: VIDEO_MAX_COUNT,
      maxDurationSec: VIDEO_MAX_DURATION_SEC,
    },
  },
});
