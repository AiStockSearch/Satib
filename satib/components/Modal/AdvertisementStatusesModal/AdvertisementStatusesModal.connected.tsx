import React from 'react';
import { AdvertisementStatusesModalScreen } from './AdvertisementStatusesModal.screen';
import type { AdvertisementStatusesModalProps } from './AdvertisementStatusesModal.types';

export function AdvertisementStatusesModalConnected({
  visible,
  onClose,
  items,
  onSelect,
}: AdvertisementStatusesModalProps) {

  return (
    <AdvertisementStatusesModalScreen
      visible={visible}
      onClose={onClose}
      items={items}
      onSelect={onSelect}
    />
  );
}
