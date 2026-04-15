import { resolveVideoPolicyToastMessage } from '../domain/mediaPolicy';
import { i18n } from '@/i18n/i18nInstance';

describe('resolveVideoPolicyToastMessage', () => {
  it('returns not-allowed message', () => {
    const message = resolveVideoPolicyToastMessage({
      messageKey: 'listing.media.video_not_allowed_for_category',
      maxDurationSec: 60,
      i18n,
    });

    expect(message).toBe('Для этой категории нельзя добавлять видео');
  });

  it('returns video-limit message', () => {
    const message = resolveVideoPolicyToastMessage({
      messageKey: 'listing.media.video_limit_reached',
      maxDurationSec: 60,
      i18n,
    });

    expect(message).toBe('Можно добавить только одно видео');
  });

  it('returns video-too-long message with interpolated seconds', () => {
    const message = resolveVideoPolicyToastMessage({
      messageKey: 'listing.media.video_too_long',
      maxDurationSec: 60,
      i18n,
    });

    expect(message).toBe('Длительность видео не должна превышать 60 секунд');
  });
});
