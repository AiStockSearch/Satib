import React from 'react';

import { ActivePromotionsModalScreen } from './ActivePromotionsModal.screen';
import type { ActivePromotionsModalProps } from './ActivePromotionsModal.types';

export function ActivePromotionsModalConnected(props: ActivePromotionsModalProps) {
  return <ActivePromotionsModalScreen {...props} />;
}
