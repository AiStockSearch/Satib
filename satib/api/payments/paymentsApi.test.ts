import type { AxiosInstance } from 'axios';

import { createPaymentsApi } from './paymentsApi';

const mockPost = jest.fn(async () => ({ status: 201, data: { redirectUrl: 'https://pay.test/redirect', idempotencyKey: 'k' } }));
const mockGet = jest.fn(async () => ({ status: 200, data: {} }));

jest.mock('@/api/http/axiosClient', () => {
  return {
    createAuthenticatedAxiosClient: jest.fn(() => {
      const http: Partial<AxiosInstance> = {
        post: mockPost as AxiosInstance['post'],
        get: mockGet as AxiosInstance['get'],
      };
      return http as AxiosInstance;
    }),
  };
});

describe('paymentsApi', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calls top-up endpoint with payload', async () => {
    const api = createPaymentsApi({ baseUrl: 'https://example.com' });
    await api.topUp({ amount: 1000, method: 'PAYME', idempotencyKey: '00000000-0000-4000-8000-000000000000' });
    expect(mockPost).toHaveBeenCalledWith('/payments/top-up', expect.any(Object));
  });
});

