import React from 'react';
import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import { ListingActionsModalScreen } from './ListingActionsModal.screen';
import type { ListingActionsModalProps } from './ListingActionsModal.types';

export function ListingActionsModalConnected({
  visible,
  closeLabel,
  showCloseButton = true,
  onClose,
  items,
  onSelect,
}: ListingActionsModalProps) {
  const { i18n } = useLingui();

  return (
    <ListingActionsModalScreen
      visible={visible}
      closeLabel={closeLabel ?? i18n._(t`Закрыть`)}
      showCloseButton={showCloseButton}
      onClose={onClose}
      items={items}
      onSelect={onSelect}
    />
  );
}
