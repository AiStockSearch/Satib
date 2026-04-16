import { createVerifySession } from '@/core/auth/verifySession';

describe('verifySession', () => {
  it('returns blocked_or_revoked when me indicates blocked', async () => {
    const verify = createVerifySession({
      refreshAccessToken: jest.fn().mockResolvedValue('token'),
      getMeStatus: jest.fn().mockResolvedValue({ state: 'blocked_or_revoked' }),
    });

    await expect(verify()).resolves.toEqual({ state: 'blocked_or_revoked', reason: 'me_blocked' });
  });

  it('returns transient_failure on network refresh errors', async () => {
    const verify = createVerifySession({
      refreshAccessToken: jest
        .fn()
        .mockRejectedValue(Object.assign(new Error('timeout'), { code: 'ECONNABORTED' })),
      getMeStatus: jest.fn(),
    });

    await expect(verify()).resolves.toEqual({ state: 'transient_failure', reason: 'refresh_transient' });
  });

  it('runs single-flight for parallel calls', async () => {
    let resolveRefresh: ((value: string) => void) | undefined;

    const refreshAccessToken = jest.fn().mockImplementation(
      () =>
        new Promise<string>((resolve) => {
          resolveRefresh = resolve;
        })
    );
    const getMeStatus = jest.fn().mockResolvedValue({ state: 'valid' });
    const verify = createVerifySession({ refreshAccessToken, getMeStatus });

    const p1 = verify();
    const p2 = verify();

    if (!resolveRefresh) {
      throw new Error('refresh resolver is not initialized');
    }

    resolveRefresh('new-token');
    await Promise.all([p1, p2]);

    expect(refreshAccessToken).toHaveBeenCalledTimes(1);
    expect(getMeStatus).toHaveBeenCalledTimes(1);
  });
});
