/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';

import { ModalOptionRow } from './ModalOptionRow';

const baseItem = { id: 'opt-1', label: 'Первый вариант', leading: { type: 'none' as const } };

export default {
  Default: () => (
    <ModalOptionRow item={baseItem} onPress={() => undefined} testID='modal-option-cosmos' />
  ),
  WithSubtitle: () => (
    <ModalOptionRow
      item={{ ...baseItem, id: 'opt-2', subtitle: 'Пояснение' }}
      onPress={() => undefined}
      testID='modal-option-cosmos'
    />
  ),
  Destructive: () => (
    <ModalOptionRow
      item={{ ...baseItem, id: 'opt-3', label: 'Удалить', destructive: true }}
      onPress={() => undefined}
      testID='modal-option-cosmos'
    />
  ),
};
