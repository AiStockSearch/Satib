import { validateAddressSearchQuery } from '../validate/validateAddressSearchQuery';

describe('validateAddressSearchQuery', () => {
  it('rejects empty', () => {
    expect(validateAddressSearchQuery('   ')).toEqual({ ok: false, errorKey: 'empty' });
  });

  it('returns normalized', () => {
    expect(validateAddressSearchQuery('  Tashkent  ')).toEqual({ ok: true, normalized: 'tashkent' });
  });

  it('rejects too long', () => {
    const q = 'a'.repeat(513);
    expect(validateAddressSearchQuery(q)).toEqual({ ok: false, errorKey: 'too_long' });
  });
});
