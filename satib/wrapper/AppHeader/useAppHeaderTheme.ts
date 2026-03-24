import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';

export type AppHeaderThemeTokens = {
  /** Фон полосы хедера в variant `listing` (серый «канвас» под белой кнопкой назад). */
  listingHeaderBg: string;
  text: string;
  tint: string;
  borderBottom: string;
  searchFieldBg: string;
  searchPlaceholder: string;
  /** Фон квадратной кнопки «назад» в listing: белая плитка на сером хедере. */
  listingBackBg: string;
  /** Светлый хедер: фон шелла по умолчанию (вместо хардкода #fff). */
  defaultShellBg: string;
  /** Вторичный текст под заголовком / плейсхолдеры в контексте шапки. */
  secondaryLabel: string;
  /** Иконки на светлых плитках (всегда контраст к white pill). */
  chromeGlyphOnPill: string;
};

export function useAppHeaderTheme(): AppHeaderThemeTokens {
  const { colors } = useTheme<AppRestyleTheme>();

  return {
    listingHeaderBg: colors.headerListingCanvasBg,
    text: colors.foregroundRegular,
    tint: colors.tabIconActive,
    borderBottom: colors.headerChromeSeparator,
    searchFieldBg: colors.headerSearchFieldBg,
    searchPlaceholder: colors.foregroundSubdued,
    listingBackBg: colors.headerListingBackPlate,
    defaultShellBg: colors.headerDefaultShellBg,
    secondaryLabel: colors.foregroundSubdued,
    chromeGlyphOnPill: colors.headerChromeGlyphOnPill,
  };
}
