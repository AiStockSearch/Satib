import { normalizeWhitespaceAddress } from '../normalize/addressString';

describe('normalizeWhitespaceAddress', () => {
  it('collapses whitespace', () => {
    expect(normalizeWhitespaceAddress('  a   b  ')).toBe('a b');
  });
});
