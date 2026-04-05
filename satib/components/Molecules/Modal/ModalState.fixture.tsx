/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ModalState } from './ModalState';

export default {
  Loading: () => <ModalState kind='loading' testIDPrefix='cosmos-modal-state' />,
  ErrorWithRetry: () => (
    <ModalState
      kind='error'
      description='Сеть недоступна'
      onRetry={() => undefined}
      testIDPrefix='cosmos-modal-state'
    />
  ),
  Empty: () => <ModalState kind='empty' testIDPrefix='cosmos-modal-state' />,
};
