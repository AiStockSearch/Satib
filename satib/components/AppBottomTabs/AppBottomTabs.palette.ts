
export type BottomTabsColorScheme = 'light' | 'dark';

import { colors as colorsConstants } from '@/constants/Colors';
export type Palette = {
  bg: string;
  text: string;
  muted: string;
  border: string;
  active: string;
  activeBg: string;
  /** Фон внутреннего круга CTA «+». */
  ctaInnerBg: string;
  /** Бейдж «новое в чатах». */
  badgeDot: string;
  /** Обводка-хало бейджа (контраст к фону таббара). */
  badgeDotRing: string;
  /** Текст на числовом бейдже «избранное» (контраст к `badgeDot`). */
  badgeCountText: string;
  /** Цвет глифа «+» на CTA. */
  ctaGlyph: string;
};

export function getBottomTabsPalette(): Palette {
  return {
    bg: colorsConstants.footerLink.background,
    text: colorsConstants.mainColor.text,
    muted: colorsConstants.footerLink.text,
    border: colorsConstants.footerLink.background,
    active: colorsConstants.mainColor.text,
    activeBg: colorsConstants.footerLink.background,
    ctaInnerBg: colorsConstants.badge.backgroundColor,
    badgeDot: colorsConstants.badge.backgroundColor,
    badgeDotRing: colorsConstants.badge.backgroundColor,
    badgeCountText: colorsConstants.badge.text,
    ctaGlyph: colorsConstants.mainColor.text,
  };
}
