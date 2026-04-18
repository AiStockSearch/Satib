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
  const prevCurrencyEnv = process.env.EXPO_PUBLIC_SATIB_PAYMENTS_TOP_UP_CURRENCY;

  beforeEach(() => {
    jest.clearAllMocks();
    delete process.env.EXPO_PUBLIC_SATIB_PAYMENTS_TOP_UP_CURRENCY;
  });

  afterAll(() => {
    if (prevCurrencyEnv === undefined) {
      delete process.env.EXPO_PUBLIC_SATIB_PAYMENTS_TOP_UP_CURRENCY;
    } else {
      process.env.EXPO_PUBLIC_SATIB_PAYMENTS_TOP_UP_CURRENCY = prevCurrencyEnv;
    }
  });

  it('calls top-up endpoint with payload and default currency UZS', async () => {
    const api = createPaymentsApi({ baseUrl: 'https://example.com' });
    await api.topUp({ amount: 1000, method: 'PAYME', idempotencyKey: '00000000-0000-4000-8000-000000000000' });
    expect(mockPost).toHaveBeenCalledWith('/payments/top-up', {
      amount: 1000,
      method: 'PAYME',
      idempotencyKey: '00000000-0000-4000-8000-000000000000',
      currency: 'UZS',
    });
  });

  it('uses EXPO_PUBLIC_SATIB_PAYMENTS_TOP_UP_CURRENCY when currency omitted', async () => {
    process.env.EXPO_PUBLIC_SATIB_PAYMENTS_TOP_UP_CURRENCY = 'USD';
    const api = createPaymentsApi({ baseUrl: 'https://example.com' });
    await api.topUp({ amount: 500, method: 'CLICK', idempotencyKey: '00000000-0000-4000-8000-000000000001' });
    expect(mockPost).toHaveBeenCalledWith(
      '/payments/top-up',
      expect.objectContaining({ currency: 'USD' })
    );
  });

  it('keeps explicit currency over env', async () => {
    process.env.EXPO_PUBLIC_SATIB_PAYMENTS_TOP_UP_CURRENCY = 'USD';
    const api = createPaymentsApi({ baseUrl: 'https://example.com' });
    await api.topUp({
      amount: 1,
      method: 'PAYME',
      idempotencyKey: '00000000-0000-4000-8000-000000000002',
      currency: 'KZT',
    });
    expect(mockPost).toHaveBeenCalledWith(
      '/payments/top-up',
      expect.objectContaining({ currency: 'KZT' })
    );
  });
});

