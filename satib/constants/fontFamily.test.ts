import { FONT_FAMILY, resolveFontFamily, resolveFontFamilyKey } from './fontFamily';

describe('fontFamily resolver', () => {
  it('maps Inter aliases to InterRegular', () => {
    expect(resolveFontFamily('Inter')).toBe(FONT_FAMILY.interRegular);
    expect(resolveFontFamily('inter_regular')).toBe(FONT_FAMILY.interRegular);
    expect(resolveFontFamily('inter-regular')).toBe(FONT_FAMILY.interRegular);
  });

  it('maps InterMedium aliases to InterMedium', () => {
    expect(resolveFontFamily('InterMedium')).toBe(FONT_FAMILY.interMedium);
    expect(resolveFontFamily('inter-medium')).toBe(FONT_FAMILY.interMedium);
    expect(resolveFontFamily('inter medium')).toBe(FONT_FAMILY.interMedium);
  });

  it('maps InterDisplay medium aliases to InterDisplayMedium', () => {
    expect(resolveFontFamily('InterDisplay-Medium')).toBe(FONT_FAMILY.interDisplayMedium);
    expect(resolveFontFamily('inter display medium')).toBe(FONT_FAMILY.interDisplayMedium);
    expect(resolveFontFamily('inter_display_medium')).toBe(FONT_FAMILY.interDisplayMedium);
  });

  it('maps monospace aliases to SpaceMono', () => {
    expect(resolveFontFamily('monospace')).toBe(FONT_FAMILY.spaceMono);
    expect(resolveFontFamily('SpaceMono')).toBe(FONT_FAMILY.spaceMono);
  });

  it('returns fallback when alias is unknown', () => {
    expect(resolveFontFamily('unknown-font')).toBe(FONT_FAMILY.interRegular);
    expect(resolveFontFamily('unknown-font', 'interDisplayBold')).toBe(FONT_FAMILY.interDisplayBold);
  });

  it('returns normalized token key for dynamic input', () => {
    expect(resolveFontFamilyKey('Inter')).toBe('interRegular');
    expect(resolveFontFamilyKey('InterDisplay-Medium')).toBe('interDisplayMedium');
    expect(resolveFontFamilyKey('something-else', 'interBold')).toBe('interBold');
  });
});
