import { parseRatingStars } from './parseRatingStars';

describe('parseRatingStars', () => {
  it('parses comma decimal', () => {
    expect(parseRatingStars('4,0')).toBe(4);
  });

  it('parses dot decimal and rounds', () => {
    expect(parseRatingStars('4.4')).toBe(4);
    expect(parseRatingStars('4.5')).toBe(5);
  });

  it('extracts first number from noisy string', () => {
    expect(parseRatingStars('★ 3.2 из 5')).toBe(3);
  });

  it('returns 0 for empty', () => {
    expect(parseRatingStars('')).toBe(0);
    expect(parseRatingStars('нет оценки')).toBe(0);
  });

  it('clamps to 0–5', () => {
    expect(parseRatingStars('10')).toBe(5);
    expect(parseRatingStars('-1')).toBe(0);
  });
});
