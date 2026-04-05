/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ModalButtonRow } from './ModalButtonRow';

export default {
  PrimarySecondary: () => (
    <ModalButtonRow
      primary={{ label: 'Продолжить', onPress: () => undefined, testID: 'modal-primary' }}
      secondary={{ label: 'Отмена', onPress: () => undefined, variant: 'ghost', testID: 'modal-secondary' }}
    />
  ),
  PrimaryOnly: () => (
    <ModalButtonRow primary={{ label: 'OK', onPress: () => undefined, testID: 'modal-primary-only' }} />
  ),
};
