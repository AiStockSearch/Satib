import React from 'react';

import { ActivePromotionsModalScreen } from './ActivePromotionsModal.screen';
import type { ActivePromotionsModalProps } from './ActivePromotionsModal.types';

export function ActivePromotionsModalConnected({
  closeLabel,
  showCloseButton = true,
  ...rest
}: ActivePromotionsModalProps) {
  return (
    <ActivePromotionsModalScreen
      {...rest}
      closeLabel={closeLabel ?? 'Закрыть'}
      showCloseButton={showCloseButton}
    />
  );
}
