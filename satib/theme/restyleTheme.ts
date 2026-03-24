import { createTheme } from '@shopify/restyle';
import { themes } from '@shopify/polaris-tokens';

/** Тёмный глиф на светлых «плитках» шапки (назад / экшены) — всегда light-mobile text, в т.ч. в dark scheme. */
const polarisLightMobileText = themes['light-mobile'].color['color-text'];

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
 * `scheme` — для пары ключей, где light/dark слайсы Polaris дают разный смысл (канвас шапки/таббара).
 */
function buildAppRestyleTheme(slice: PolarisThemeSlice, scheme: 'light' | 'dark') {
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
      /** App shell — header / listing (RF-C3a) */
      headerListingCanvasBg:
        scheme === 'light' ? c['color-bg-surface-secondary'] : c['color-bg'],
      headerDefaultShellBg: c['color-bg-surface'],
      headerChromeSeparator: c['color-border-secondary'],
      headerSearchFieldBg: c['color-bg-fill-secondary'],
      headerListingBackPlate:
        scheme === 'light' ? c['color-bg-surface'] : c['color-bg-surface-secondary-active'],
      headerChromeGlyphOnPill: polarisLightMobileText,
      /** Bottom tabs bar */
      tabBarCanvasBg: scheme === 'light' ? c['color-bg-surface'] : c['color-bg'],
      tabIconActive: scheme === 'light' ? c['color-text-link'] : c['color-text'],
      tabMutedForeground: c['color-text-secondary'],
      tabBarBorder: c['color-border-secondary'],
      tabActiveWash: c['color-bg-fill-info-secondary'],
      tabCtaOuter: c['color-bg-surface'],
      tabCtaInner: c['color-bg-fill-success'],
      tabBadgeDot: c['color-bg-fill-critical'],
      /** Home — featured promo offer card (RF-C3b) */
      homeOfferFeaturedSurface: c['color-bg-fill-info-secondary'],
      homeOfferFeaturedBadgeBg: c['color-bg-fill-info'],
      homeOfferFeaturedBadgeText: c['color-text-info'],
      homeOfferFeaturedBadgeBorder: c['color-border-secondary'],
      homeOfferFeaturedHeadline: c['color-text'],
      homeOfferFeaturedSubtitle: c['color-text-secondary'],
      homeOfferFeaturedCtaBg: c['color-bg-fill-info'],
      homeOfferFeaturedCtaText: c['color-text-info'],
      homeOfferFeaturedCtaBorder: c['color-border-secondary'],
      /** Home — grid offer card */
      homeOfferGridSurface: scheme === 'light' ? c['color-bg-surface'] : c['color-bg-fill-secondary'],
      homeOfferGridImagePlaceholderBg: c['color-bg-fill-tertiary'],
      homeOfferGridImageBorder: c['color-border'],
      /** Home — accordion carousel thumb */
      homeAccordionThumbSurface: c['color-bg-surface'],
      homeAccordionThumbBorder: c['color-border'],
      /** Listing details — объявление (RF-C3c) */
      listingDetailsScreenCanvas:
        scheme === 'light' ? c['color-bg-surface-secondary'] : c['color-bg'],
      listingDetailsSurface: c['color-bg-surface'],
      listingDetailsTextPrimary: c['color-text'],
      listingDetailsTextSecondary: c['color-text-secondary'],
      listingDetailsTextMeta: c['color-text-secondary'],
      listingDetailsBorderHairline: c['color-border'],
      listingDetailsBorderFaint: c['color-border-secondary'],
      listingDetailsHeroImageBorder: c['color-border'],
      listingDetailsPagerDot: c['color-bg-fill-tertiary'],
      listingDetailsPagerDotActive: c['color-text-secondary'],
      listingDetailsTagPillBg: c['color-bg-fill-tertiary'],
      listingDetailsTagPillText: c['color-text-secondary'],
      listingDetailsCtaCallBg: c['color-bg-fill-success'],
      listingDetailsCtaCallLabel: c['color-text-success-on-bg-fill'],
      listingDetailsCtaChatBg: c['color-bg-fill-info'],
      listingDetailsCtaChatLabel: c['color-text-info-on-bg-fill'],
      listingDetailsInputSurface: c['color-bg-fill-secondary'],
      listingDetailsQuickChipBg: c['color-bg-fill-inverse'],
      listingDetailsQuickChipLabel: c['color-text-inverse'],
      listingDetailsReportRowBg: c['color-bg-fill-secondary'],
      listingDetailsPlaceholder: c['color-text-secondary'],
      listingDetailsSendIconActive: c['color-text-link'],
      listingDetailsSendIconMuted: c['color-text-disabled'],
      listingDetailsReportIcon: c['color-text-secondary'],
      listingDetailsLink: c['color-text-link'],
      listingDetailsSimilarImagePlaceholder: c['color-bg-fill-tertiary'],
      listingDetailsAvatarFallbackBg: c['color-bg-fill-inverse'],
      listingDetailsAvatarFallbackText: c['color-text-inverse'],
      listingDetailsAvatarImagePlaceholderBg: c['color-bg-fill-inverse'],
      listingDetailsDecorativeIconStroke: c['color-text-secondary'],
      listingDetailsStarOn: c['color-bg-fill-caution'],
      listingDetailsStarOff: c['color-text-critical'],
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

export const appRestyleThemeLight = buildAppRestyleTheme(themes['light-mobile'], 'light');

export const appRestyleThemeDark = buildAppRestyleTheme(themes['dark-experimental'], 'dark');

export type AppRestyleTheme = typeof appRestyleThemeLight;
