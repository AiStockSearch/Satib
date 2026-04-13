import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { installHttpTracing } from '@/api/http/tracing';

describe('installHttpTracing logger integration', () => {
  it('emits api.request.start with payload policy full', () => {
    const logApiStart = jest.fn();
    const client = {
      interceptors: {
        request: {
          use: jest.fn(),
        },
      },
    } as unknown as AxiosInstance;

    installHttpTracing(client, 'auth', {
      logger: {
        debug: jest.fn(),
        info: jest.fn(),
        warn: jest.fn(),
        error: jest.fn(),
        logApiStart,
        logApiSuccess: jest.fn(),
        logApiFail: jest.fn(),
        logUiAction: jest.fn(),
        logNavTransition: jest.fn(),
        logError: jest.fn(),
      },
      payloadPolicy: {
        '/auth/login': 'full',
      },
    });

    const useMock = client.interceptors.request.use as unknown as jest.Mock;
    const onRequest = useMock.mock.calls[0][0] as (cfg: InternalAxiosRequestConfig) => InternalAxiosRequestConfig;

    onRequest({
      url: '/auth/login',
      method: 'post',
      params: { source: 'test' },
      data: { phone: '+7701', code: '1234' },
      headers: {},
    } as InternalAxiosRequestConfig);

    expect(logApiStart).toHaveBeenCalledWith(
      expect.objectContaining({
        method: 'POST',
        urlKey: '/auth/login',
        sensitive: true,
      })
    );
  });
});
