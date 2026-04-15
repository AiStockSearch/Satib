import { createDefaultMediaPolicy } from './defaultPolicy';
import { categoryVideoRule } from './rules/categoryVideoRule';
import { videoLimitsRule } from './rules/videoLimitsRule';
import { sanitizeMediaPolicy } from './sanitizePolicy';
import type { MediaPolicy, MediaPolicyContext, MediaRule } from './types';

const mediaPolicyRules: ReadonlyArray<MediaRule> = [
  categoryVideoRule,
  videoLimitsRule,
];

export function createMediaPolicy(context: MediaPolicyContext): MediaPolicy {
  const resolvedPolicy = mediaPolicyRules.reduce<MediaPolicy>(
    (policy, rule) => rule(policy, context),
    createDefaultMediaPolicy(),
  );

  return sanitizeMediaPolicy(resolvedPolicy);
}
