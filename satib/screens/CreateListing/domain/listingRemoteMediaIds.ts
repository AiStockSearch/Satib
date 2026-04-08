/** Префикс локального id медиа для фото, уже существующих на сервере (CDN URL в `localUri`). */
export const LISTING_REMOTE_PHOTO_ID_PREFIX = 'srv:' as const;

export function isListingRemotePhotoMediaId(id: string): boolean {
  return String(id ?? '').startsWith(LISTING_REMOTE_PHOTO_ID_PREFIX);
}

/** Server-side photo id из `AdPhotoDto.id`. */
export function listingRemotePhotoServerId(id: string): string | null {
  if (!isListingRemotePhotoMediaId(id)) return null;
  const sid = id.slice(LISTING_REMOTE_PHOTO_ID_PREFIX.length).trim();
  return sid.length > 0 ? sid : null;
}

export function isRemoteListingMediaUri(uri: string): boolean {
  const u = String(uri ?? '');
  return u.startsWith('https://') || u.startsWith('http://');
}
