import { parseSearchAdsListValidationError } from './parseSearchAdsListValidationError';

function axiosLike400(body: Record<string, unknown>) {
  return {
    response: { status: 400, data: body },
  };
}

describe('parseSearchAdsListValidationError', () => {
  it('returns null when not 400', () => {
    expect(parseSearchAdsListValidationError(axiosLike400({ statusCode: 401, message: 'x' }))).toBeNull();
    expect(parseSearchAdsListValidationError(new Error('network'))).toBeNull();
  });

  it('maps INVALID_SORT', () => {
    expect(
      parseSearchAdsListValidationError(
        axiosLike400({ statusCode: 400, message: 'INVALID_SORT', error: 'Bad Request' })
      )
    ).toBe('INVALID_SORT');
  });

  it('maps INVALID_QUERY_PARAM and uses response.status when statusCode omitted', () => {
    expect(
      parseSearchAdsListValidationError(axiosLike400({ message: 'INVALID_QUERY_PARAM' }))
    ).toBe('INVALID_QUERY_PARAM');
  });

  it('maps INVALID_CURSOR substring', () => {
    expect(
      parseSearchAdsListValidationError(axiosLike400({ statusCode: 400, message: 'Error: INVALID_CURSOR for sort' }))
    ).toBe('INVALID_CURSOR');
  });

  it('returns UNKNOWN_VALIDATION for other 400 messages', () => {
    expect(
      parseSearchAdsListValidationError(axiosLike400({ statusCode: 400, message: 'something else' }))
    ).toBe('UNKNOWN_VALIDATION');
  });

  it('maps NestJS array message property sort should not exist', () => {
    expect(
      parseSearchAdsListValidationError(
        axiosLike400({
          statusCode: 400,
          message: ['property sort should not exist'],
          error: 'Bad Request',
        })
      )
    ).toBe('SORT_QUERY_REJECTED');
  });
});
