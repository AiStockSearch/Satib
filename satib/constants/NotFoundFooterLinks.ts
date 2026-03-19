import type { ImageSourcePropType } from 'react-native';

export type NotFoundFooterLinkKey = 'telegram' | 'instagram';

export type NotFoundFooterLinkItem = {
  key: NotFoundFooterLinkKey;
  href?: string;
  testID: string;
  icon: ImageSourcePropType;
  overlayIcon?: ImageSourcePropType;
};

const TELEGRAM_HREF = process.env.EXPO_PUBLIC_SATIB_TELEGRAM_URL as string | undefined;
const INSTAGRAM_HREF = process.env.EXPO_PUBLIC_SATIB_INSTAGRAM_URL as string | undefined;

// Источник URL для футера страницы “404”.
// Значения берутся из EXPO_PUBLIC_* окружения и могут быть undefined — тогда иконка не кликабельна.
export const NOT_FOUND_FOOTER_LINKS: ReadonlyArray<NotFoundFooterLinkItem> = [
  {
    key: 'telegram',
    href: TELEGRAM_HREF,
    testID: 'not-found-footer-telegram-link',
    icon: require('../assets/images/not-found/telegram.png'),
    overlayIcon: require('../assets/images/not-found/telegram_overlay.png'),
  },
  {
    key: 'instagram',
    href: INSTAGRAM_HREF,
    testID: 'not-found-footer-instagram-link',
    icon: require('../assets/images/not-found/instagram.png'),
  },
] as const;

