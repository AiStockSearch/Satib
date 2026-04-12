import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { getCtaButtonColors } from '../ctaButtonCatalog';

const colors = appRestyleThemeLight.colors;

describe('getCtaButtonColors', () => {
  it.each([
    ['primary', 'primarySolid'],
    ['success', 'successSolid'],
    ['destructive', 'dangerSolid'],
    ['secondary', 'tertiarySolid'],
    ['ghost', 'linkPrimary'],
  ] as const)('maps legacy %s to same palette as %s', (legacy, canonical) => {
    expect(getCtaButtonColors(colors, legacy)).toEqual(getCtaButtonColors(colors, canonical));
  });

  it('returns modal palette for modalPrimary unchanged by legacy mapper', () => {
    const modal = getCtaButtonColors(colors, 'modalPrimary');
    expect(modal.bg).toBe(colors.modalButtonPrimaryBg);
    expect(modal.label).toBe(colors.modalButtonPrimaryLabel);
  });

  it('uses theme ghost surface token for link variant backgrounds', () => {
    const linkPrimary = getCtaButtonColors(colors, 'linkPrimary');
    const linkDanger = getCtaButtonColors(colors, 'linkDanger');
    expect(linkPrimary.bg).toBe(colors.ctaGhostBg);
    expect(linkPrimary.bgPressed).toBe(colors.ctaGhostBg);
    expect(linkDanger.bg).toBe(colors.ctaGhostBg);
    expect(linkDanger.bgPressed).toBe(colors.ctaGhostBg);
  });
});
