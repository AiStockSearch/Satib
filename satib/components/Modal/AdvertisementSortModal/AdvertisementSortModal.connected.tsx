import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import React, { memo } from 'react';

import type { AdvertisementSortModalProps } from './AdvertisementSortModal.types';
import { AdvertisementSortModalScreen } from './AdvertisementSortModal.screen';

export const AdvertisementSortModalConnected = memo(function AdvertisementSortModalConnected(props: AdvertisementSortModalProps) {
  const { i18n } = useLingui();

  return (
    <AdvertisementSortModalScreen
      {...props}
      title={i18n._(t`Сортировка`)}
      closeLabel={i18n._(t`Закрыть`)}
    />
  );
});

