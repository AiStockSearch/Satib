import { remTokenToPx } from './remTokenToPx';

describe('remTokenToPx', () => {
  it.each([
    ['1rem', 16],
    ['0.5rem', 8],
    ['1.25rem', 20],
    ['  2rem  ', 32],
    ['0rem', 0],
  ])('parses %s → %i px', (input, expected) => {
    expect(remTokenToPx(input)).toBe(expected);
  });

  it.each([
    ['', 0],
    ['   ', 0],
    ['not-a-number', 0],
    ['rem', 0],
    ['NaN', 0],
  ])('returns 0 for empty or non-numeric remainder: %j', (input, expected) => {
    expect(remTokenToPx(input)).toBe(expected);
  });

  it('uses parseFloat semantics for malformed decimals (stops at second dot)', () => {
    expect(remTokenToPx('1.2.3rem')).toBe(19); // 1.2 * 16 rounded
  });

  it('numeric-only string (no rem suffix) still parses leading number (documented)', () => {
    expect(remTokenToPx('2')).toBe(32);
    expect(remTokenToPx('10px')).toBe(160); // parseFloat("10px") === 10
  });
});
