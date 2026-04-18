export const SATIB_LISTING_WEB_BASE_URL = 'https://satib.uz/listing';
export const TELEGRAM_HREF = process.env.EXPO_PUBLIC_SATIB_TELEGRAM_URL as string | undefined;
export const INSTAGRAM_HREF = process.env.EXPO_PUBLIC_SATIB_INSTAGRAM_URL as string | undefined;

export const SATIB_TELEGRAM_HREF = TELEGRAM_HREF ?? 'https://t.me/satib_uz';
export const SATIB_INSTAGRAM_HREF = INSTAGRAM_HREF ?? 'https://www.instagram.com/satib_uz/';