import type { AppRestyleTheme } from '@/theme';

export type BottomTabsColorScheme = 'light' | 'dark';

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

export function getBottomTabsPalette(colors: AppRestyleTheme['colors']): Palette {
  return {
    bg: colors.tabBarCanvasBg,
    text: colors.foregroundRegular,
    muted: colors.tabMutedForeground,
    border: colors.tabBarBorder,
    active: colors.tabIconActive,
    activeBg: colors.tabActiveWash,
    ctaInnerBg: colors.tabCtaInner,
    badgeDot: colors.tabBadgeDot,
    badgeDotRing: colors.tabCtaOuter,
    badgeCountText: colors.headerActionBadgeText,
    ctaGlyph: colors.tabCtaGlyph,
  };
}
