import type { MediaPolicy } from './types';

export function createDefaultMediaPolicy(): MediaPolicy {
  return {
    capabilities: {
      photo: { enabled: true },
      video: { enabled: false },
    },
    constraints: {
      photo: { maxCount: 20 },
      video: { maxCount: 1, maxDurationSec: 60 },
    },
    messages: {
      videoNotAllowedForCategory: 'listing.media.video_not_allowed_for_category',
      videoTooLong: 'listing.media.video_too_long',
      videoLimitReached: 'listing.media.video_limit_reached',
    },
    pipeline: {
      videoCompression: 'best-effort',
      validateOnPick: true,
      validateBeforeSubmit: true,
    },
  };
}
