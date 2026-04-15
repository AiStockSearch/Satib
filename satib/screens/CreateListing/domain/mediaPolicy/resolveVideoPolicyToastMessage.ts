import { t } from '@lingui/macro';
import type { I18n } from '@lingui/core';

import type { MediaPolicyMessageKey } from './types';

export function resolveVideoPolicyToastMessage(params: {
  messageKey: MediaPolicyMessageKey;
  maxDurationSec: number;
  i18n: I18n;
}): string {
  const { messageKey, maxDurationSec, i18n } = params;

  switch (messageKey) {
    case 'listing.media.video_limit_reached':
      return i18n._(t`Можно добавить только одно видео`);
    case 'listing.media.video_too_long':
      return i18n._(t`Длительность видео не должна превышать ${maxDurationSec} секунд`);
    case 'listing.media.video_not_allowed_for_category':
    default:
      return i18n._(t`Для этой категории нельзя добавлять видео`);
  }
}
