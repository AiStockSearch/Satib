import { mapAuthErrorToUi } from './httpError';

describe('mapAuthErrorToUi', () => {
  it('maps PHONE_REQUIRED to human-readable text', () => {
    const err = { response: { data: { statusCode: 400, message: 'PHONE_REQUIRED', error: 'Bad Request' } } };
    expect(mapAuthErrorToUi(err, { fallbackMessage: 'fallback', presentation: 'field' })).toEqual(
      expect.objectContaining({ message: 'Введите номер телефона', key: 'PHONE_REQUIRED' })
    );
  });

  it('joins array messages with new lines', () => {
    const err = { response: { data: { statusCode: 400, message: ['a', 'b'], error: 'Bad Request' } } };
    expect(mapAuthErrorToUi(err, { fallbackMessage: 'fallback', presentation: 'field' }).message).toBe('a\nb');
  });

  it('extracts retry-after seconds from throttled message', () => {
    const err = { response: { data: { statusCode: 400, message: 'Слишком часто. Повторите через 60 сек.', error: 'Bad Request' } } };
    expect(mapAuthErrorToUi(err, { fallbackMessage: 'fallback', presentation: 'field' })).toEqual(
      expect.objectContaining({ key: 'THROTTLED', retryAfterSeconds: 60 })
    );
  });

  it('maps AUTH_TOKENS_MISSING to user-friendly text', () => {
    const err = new Error('AUTH_TOKENS_MISSING');
    expect(mapAuthErrorToUi(err, { fallbackMessage: 'fallback', presentation: 'toast' })).toEqual(
      expect.objectContaining({ key: 'TOKENS_MISSING' })
    );
  });
});

