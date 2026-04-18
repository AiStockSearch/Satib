import type { ImageSourcePropType } from 'react-native';

import {
  IMAGE_TELEGRAM,
  IMAGE_TELEGRAM_OVERLAY,
  IMAGE_INSTAGRAM,
  IMAGE_INSTAGRAM_OVERLAY
} from '@/constants/favorites';
import { SATIB_TELEGRAM_HREF, SATIB_INSTAGRAM_HREF } from '@/constants/links';
export type NotFoundFooterLinkKey = 'telegram' | 'instagram';

export type NotFoundFooterLinkItem = {
  key: NotFoundFooterLinkKey;
  href?: string;
  testID: string;
  icon: ImageSourcePropType;
  overlayIcon?: ImageSourcePropType;
};

// Источник URL для футера страницы “404”.
// Значения берутся из EXPO_PUBLIC_* окружения и могут быть undefined — тогда иконка не кликабельна.
export const NOT_FOUND_FOOTER_LINKS: ReadonlyArray<NotFoundFooterLinkItem> = [
  {
    key: 'telegram',
    href: SATIB_TELEGRAM_HREF,
    testID: 'not-found-footer-telegram-link',
    icon: IMAGE_TELEGRAM,
    overlayIcon: IMAGE_TELEGRAM_OVERLAY,
  },
  {
    key: 'instagram',
    href: SATIB_INSTAGRAM_HREF,
    testID: 'not-found-footer-instagram-link',
    icon: IMAGE_INSTAGRAM,
    overlayIcon: IMAGE_INSTAGRAM_OVERLAY,
  },
] as const;

