export type MediaPolicyCompressionMode = 'off' | 'best-effort';

export type MediaPolicyContext = {
  categorySlug?: string | null;
  categoryId?: string | null;
  categoryPathIds?: string[];
  categoryPathTitles?: string[];
};

export type MediaPolicyMessageKey =
  | 'listing.media.video_not_allowed_for_category'
  | 'listing.media.video_too_long'
  | 'listing.media.video_limit_reached';

export type MediaPolicy = {
  capabilities: {
    photo: { enabled: boolean };
    video: { enabled: boolean };
  };
  constraints: {
    photo: { maxCount: number };
    video: { maxCount: number; maxDurationSec: number };
  };
  messages: {
    videoNotAllowedForCategory: MediaPolicyMessageKey;
    videoTooLong: MediaPolicyMessageKey;
    videoLimitReached: MediaPolicyMessageKey;
  };
  pipeline: {
    videoCompression: MediaPolicyCompressionMode;
    validateOnPick: boolean;
    validateBeforeSubmit: boolean;
  };
};

export type MediaRule = (policy: MediaPolicy, context: MediaPolicyContext) => MediaPolicy;
