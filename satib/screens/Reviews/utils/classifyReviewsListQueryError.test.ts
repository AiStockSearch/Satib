import axios from 'axios';

import { classifyReviewsListQueryError } from './classifyReviewsListQueryError';

function axiosLike(partial: {
  response?: { status: number };
  code?: string;
  message?: string;
}): unknown {
  return {
    isAxiosError: true,
    name: 'AxiosError',
    message: partial.message ?? 'err',
    code: partial.code,
    response: partial.response,
    toJSON: () => ({}),
  };
}

describe('classifyReviewsListQueryError', () => {
  it.each([504, 502, 503] as const)('status %s → gatewayOrTimeout', (status) => {
    expect(classifyReviewsListQueryError(axiosLike({ response: { status } }))).toBe('gatewayOrTimeout');
  });

  it('ECONNABORTED → gatewayOrTimeout', () => {
    expect(classifyReviewsListQueryError(axiosLike({ code: 'ECONNABORTED' }))).toBe('gatewayOrTimeout');
  });

  it('ETIMEDOUT → gatewayOrTimeout', () => {
    expect(classifyReviewsListQueryError(axiosLike({ code: 'ETIMEDOUT' }))).toBe('gatewayOrTimeout');
  });

  it('Network Error without response → network', () => {
    expect(
      classifyReviewsListQueryError(axiosLike({ message: 'Network Error', response: undefined as any })),
    ).toBe('network');
  });

  it('ERR_NETWORK without response → network', () => {
    expect(classifyReviewsListQueryError(axiosLike({ code: 'ERR_NETWORK' }))).toBe('network');
  });

  it('other axios error → generic', () => {
    expect(classifyReviewsListQueryError(axiosLike({ response: { status: 500 } }))).toBe('generic');
  });

  it('real AxiosError 504 is classified', () => {
    const err = axios.AxiosError.from(
      new Error('gt'),
      undefined,
      undefined,
      undefined,
      {
        status: 504,
        data: {},
        statusText: 'Gateway Timeout',
        headers: {},
        config: { headers: new axios.AxiosHeaders() },
      },
    );
    expect(classifyReviewsListQueryError(err)).toBe('gatewayOrTimeout');
  });

  it('non-axios → generic', () => {
    expect(classifyReviewsListQueryError(new Error('x'))).toBe('generic');
  });
});
