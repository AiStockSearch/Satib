import MockAdapter from 'axios-mock-adapter';
import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';

describe('auth interceptor verify-required emissions', () => {
  it('emits verify-required when 401 happens after retry', async () => {
    const onVerifyRequired = jest.fn();
    const client = createAuthenticatedAxiosClient({
      baseUrl: 'https://dev.satib.test',
      tokenManager: {
        getAccessToken: () => 'old_access',
        refreshAccessToken: jest.fn().mockResolvedValue('new_access'),
      },
      onVerifyRequired,
    });
    const mock = new MockAdapter(client);

    mock.onGet('/protected').replyOnce(401, { message: 'unauthorized' });
    mock.onGet('/protected').replyOnce(401, { message: 'unauthorized' });

    await expect(client.get('/protected')).rejects.toBeTruthy();
    expect(onVerifyRequired).toHaveBeenCalledWith({
      reason: '401_after_retry',
      status: 401,
    });
  });

  it('emits verify-required on blocked-like 403', async () => {
    const onVerifyRequired = jest.fn();
    const client = createAuthenticatedAxiosClient({
      baseUrl: 'https://dev.satib.test',
      tokenManager: {
        getAccessToken: () => 'old_access',
        refreshAccessToken: jest.fn().mockResolvedValue('new_access'),
      },
      onVerifyRequired,
    });
    const mock = new MockAdapter(client);

    mock.onGet('/blocked').reply(403, { message: 'Пользователь заблокирован' });

    await expect(client.get('/blocked')).rejects.toBeTruthy();
    expect(onVerifyRequired).toHaveBeenCalledWith({
      reason: '403_blocked_like',
      status: 403,
    });
  });
});
