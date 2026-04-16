import type { AppEventMap } from '@/core/events/events.types';

describe('events.types auth verify contract', () => {
  it('accepts auth:verify-required payload shape', () => {
    const payload: AppEventMap['auth:verify-required'] = {
      source: 'http_interceptor',
      reason: '401_after_retry',
      status: 401,
    };
    expect(payload.reason).toBe('401_after_retry');
  });
});
