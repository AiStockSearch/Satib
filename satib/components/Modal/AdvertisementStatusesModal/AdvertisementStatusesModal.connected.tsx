import React from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { AdvertisementStatusesModalScreen } from './AdvertisementStatusesModal.screen';
import type { AdvertisementStatusesModalProps } from './AdvertisementStatusesModal.types';

export function AdvertisementStatusesModalConnected({
  visible,
  closeLabel,
  showCloseButton = true,
  onClose,
  items,
  onSelect,
}: AdvertisementStatusesModalProps) {
  const { i18n } = useLingui();

  return (
    <AdvertisementStatusesModalScreen
      visible={visible}
      closeLabel={closeLabel ?? i18n._(t`Закрыть`)}
      showCloseButton={showCloseButton}
      onClose={onClose}
      items={items}
      onSelect={onSelect}
    />
  );
}
