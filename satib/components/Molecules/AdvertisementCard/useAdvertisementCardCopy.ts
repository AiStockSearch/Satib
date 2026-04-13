import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';

import type { AdvertisementCardCopy } from './AdvertisementCard.types';

export function useAdvertisementCardCopy(): AdvertisementCardCopy {
  const { i18n } = useLingui();
  return {
    moderationBadge: i18n._(t`На модерации`),
    advertiseCta: i18n._(t`Рекламировать`),
    editCta: i18n._(t`Редактировать`),
    moreMenuA11yLabel: i18n._(t`Меню действий`),
  };
}
