import { isBlockedLikeAuthError } from '@/api/http/httpError';

describe('isBlockedLikeAuthError', () => {
  it('returns true for RU blocked-like auth message', () => {
    expect(isBlockedLikeAuthError(403, 'Пользователь заблокирован за нарушение правил')).toBe(true);
  });

  it('returns true for EN blocked-like auth message', () => {
    expect(isBlockedLikeAuthError(403, 'User is blocked due to policy violation')).toBe(true);
  });

  it('returns false for unrelated forbidden message', () => {
    expect(isBlockedLikeAuthError(403, 'Forbidden: scope mismatch')).toBe(false);
  });
});
