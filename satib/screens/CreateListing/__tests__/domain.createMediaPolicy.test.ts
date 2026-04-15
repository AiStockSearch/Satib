import { createMediaPolicy } from '../domain/mediaPolicy';
import { sanitizeMediaPolicy } from '../domain/mediaPolicy/sanitizePolicy';
import type { MediaPolicy } from '../domain/mediaPolicy/types';

function createPolicyWithVideoConstraints(
  maxCount: number,
  maxDurationSec: number,
): MediaPolicy {
  const basePolicy = createMediaPolicy({ categorySlug: 'auto' });
  return {
    ...basePolicy,
    constraints: {
      ...basePolicy.constraints,
      video: {
        ...basePolicy.constraints.video,
        maxCount,
        maxDurationSec,
      },
    },
  };
}

describe('createMediaPolicy', () => {
  it.each(['auto', 'real-estate'])('enables video for %s', (categorySlug) => {
    const policy = createMediaPolicy({ categorySlug });

    expect(policy.capabilities.video.enabled).toBe(true);
    expect(policy.constraints.video.maxCount).toBe(1);
    expect(policy.constraints.video.maxDurationSec).toBe(60);
  });

  it('keeps video disabled for disallowed category', () => {
    const policy = createMediaPolicy({ categorySlug: 'electronics' });

    expect(policy.capabilities.video.enabled).toBe(false);
  });

  it.each(['  AUTO  ', 'Real-Estate'])(
    'normalizes category slug and enables video for %s',
    (categorySlug) => {
      const policy = createMediaPolicy({ categorySlug });

      expect(policy.capabilities.video.enabled).toBe(true);
    },
  );

  it('applies deterministic precedence: category capability + quantitative limits', () => {
    const allowedCategoryPolicy = createMediaPolicy({ categorySlug: 'auto' });
    const disallowedCategoryPolicy = createMediaPolicy({ categorySlug: 'electronics' });

    expect(allowedCategoryPolicy.capabilities.video.enabled).toBe(true);
    expect(disallowedCategoryPolicy.capabilities.video.enabled).toBe(false);
    expect(allowedCategoryPolicy.constraints.video).toEqual({
      maxCount: 1,
      maxDurationSec: 60,
    });
    expect(disallowedCategoryPolicy.constraints.video).toEqual({
      maxCount: 1,
      maxDurationSec: 60,
    });
  });

  it('returns safe defaults for unknown category', () => {
    const policy = createMediaPolicy({ categorySlug: 'unknown-category' });

    expect(policy.capabilities.photo.enabled).toBe(true);
    expect(policy.capabilities.video.enabled).toBe(false);
    expect(policy.constraints.video.maxCount).toBe(1);
    expect(policy.constraints.video.maxDurationSec).toBe(60);
    expect(policy.pipeline.validateOnPick).toBe(true);
    expect(policy.pipeline.validateBeforeSubmit).toBe(true);
  });

  it('returns safe defaults when categorySlug is null', () => {
    const policy = createMediaPolicy({ categorySlug: null });

    expect(policy.capabilities.photo.enabled).toBe(true);
    expect(policy.capabilities.video.enabled).toBe(false);
    expect(policy.constraints.video.maxCount).toBe(1);
    expect(policy.constraints.video.maxDurationSec).toBe(60);
    expect(policy.pipeline.validateOnPick).toBe(true);
    expect(policy.pipeline.validateBeforeSubmit).toBe(true);
  });

  it('is deterministic across repeated calls with same context', () => {
    const first = createMediaPolicy({ categorySlug: 'unknown-category' });
    const second = createMediaPolicy({ categorySlug: 'unknown-category' });

    expect(second).toEqual(first);
  });

  it('returns isolated objects per call', () => {
    const first = createMediaPolicy({ categorySlug: 'unknown-category' });
    first.constraints.video.maxDurationSec = 999;

    const second = createMediaPolicy({ categorySlug: 'unknown-category' });
    expect(second.constraints.video.maxDurationSec).toBe(60);
  });

  it('sanitizes non-finite video constraints to finite defaults', () => {
    const sanitizedPolicy = sanitizeMediaPolicy(
      createPolicyWithVideoConstraints(Number.NaN, Number.POSITIVE_INFINITY),
    );

    expect(Number.isFinite(sanitizedPolicy.constraints.video.maxCount)).toBe(true);
    expect(Number.isFinite(sanitizedPolicy.constraints.video.maxDurationSec)).toBe(true);
    expect(sanitizedPolicy.constraints.video.maxCount).toBe(1);
    expect(sanitizedPolicy.constraints.video.maxDurationSec).toBe(60);
  });

  it('sanitizes negative and fractional video constraints', () => {
    const sanitizedPolicy = sanitizeMediaPolicy(createPolicyWithVideoConstraints(-2.9, 60.9));

    expect(Number.isFinite(sanitizedPolicy.constraints.video.maxCount)).toBe(true);
    expect(Number.isFinite(sanitizedPolicy.constraints.video.maxDurationSec)).toBe(true);
    expect(sanitizedPolicy.constraints.video.maxCount).toBe(1);
    expect(sanitizedPolicy.constraints.video.maxDurationSec).toBe(60);
  });
});
