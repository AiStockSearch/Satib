import type { AxiosResponse } from 'axios';

import { parseRefreshTokensFromAxiosResponse } from '@/api/auth/refreshTokensParser';

function makeResp(partial: Partial<AxiosResponse<unknown>>): AxiosResponse<unknown> {
  return {
    data: {},
    status: 200,
    statusText: 'OK',
    headers: {},
    config: {} as AxiosResponse['config'],
    ...partial,
  } as AxiosResponse<unknown>;
}

describe('parseRefreshTokensFromAxiosResponse', () => {
  it('берёт accessToken из корня тела', () => {
    const r = parseRefreshTokensFromAxiosResponse(
      makeResp({ data: { accessToken: 'a1', refreshToken: 'r1' } })
    );
    expect(r).toEqual({ accessToken: 'a1', refreshToken: 'r1' });
  });

  it('берёт токены из вложенного tokens', () => {
    const r = parseRefreshTokensFromAxiosResponse(
      makeResp({ data: { success: true, tokens: { accessToken: 'a2', refreshToken: 'r2' } } })
    );
    expect(r).toEqual({ accessToken: 'a2', refreshToken: 'r2' });
  });

  it('берёт access из Authorization: Bearer', () => {
    const r = parseRefreshTokensFromAxiosResponse(
      makeResp({
        data: { success: true },
        headers: { authorization: 'Bearer jwt-from-header' },
      })
    );
    expect(r).toEqual({ accessToken: 'jwt-from-header' });
  });

  it('бросает, если токен нигде не найден', () => {
    expect(() =>
      parseRefreshTokensFromAxiosResponse(makeResp({ data: { success: true }, headers: {} }))
    ).toThrow('AUTH_REFRESH_MISSING_ACCESS_TOKEN');
  });
});
