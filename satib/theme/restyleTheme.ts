import { createTheme } from '@shopify/restyle';
import { themes } from '@shopify/polaris-tokens';

/** Polaris `rem` spacing → px for Restyle numeric spacing. */
function remTokenToPx(remStr: string): number {
  const raw = remStr.replace(/rem/g, '').trim();
  const n = parseFloat(raw);
  if (Number.isNaN(n)) return 0;
  return Math.round(n * 16);
}

type PolarisThemeSlice = {
  color: (typeof themes)['light']['color'];
  space: (typeof themes)['light']['space'];
};

/**
 * Семантическая тема приложения (Crystal): маппинг Polaris → ключи Restyle.
 * Light: `light-mobile`; dark: `dark-experimental` (Polaris v9).
 */
function buildAppRestyleTheme(slice: PolarisThemeSlice) {
  const c = slice.color;
  const s = slice.space;

  return createTheme({
    colors: {
      body: c['color-text'],
      backgroundRegular: c['color-bg'],
      backgroundSubdued: c['color-bg-surface-secondary'],
      backgroundSurface: c['color-bg-surface'],
      foregroundRegular: c['color-text'],
      foregroundOff: c['color-text-secondary'],
      foregroundSubdued: c['color-text-secondary'],
      foregroundContrasting: c['color-text-brand-on-bg-fill'],
      foregroundSuccess: c['color-text-success'],
      highlightPrimary: c['color-text-link'],
      highlightPrimaryDisabled: c['color-text-disabled'],
      buttonBackgroundPlain: c['color-bg-fill-secondary'],
      errorPrimary: c['color-text-critical'],
      iconBackgroundDark: c['color-bg-surface-inverse'],
      borderSubtle: c['color-border'],
    },
    spacing: {
      none: remTokenToPx(s['space-0']),
      xxs: remTokenToPx(s['space-050']),
      xs: remTokenToPx(s['space-100']),
      s: remTokenToPx(s['space-200']),
      m: remTokenToPx(s['space-300']),
      l: remTokenToPx(s['space-400']),
      xl: remTokenToPx(s['space-500']),
      xxl: remTokenToPx(s['space-800']),
    },
  });
}

export const appRestyleThemeLight = buildAppRestyleTheme(themes['light-mobile']);

export const appRestyleThemeDark = buildAppRestyleTheme(themes['dark-experimental']);

export type AppRestyleTheme = typeof appRestyleThemeLight;
