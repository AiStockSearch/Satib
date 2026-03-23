import React from 'react';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';

import { SortingModalScreen } from './SortingModal.screen';
import type { SortingModalProps, SortingOptionItem } from './SortingModal.types';

const DEFAULT_OPTION_IDS = {
  NEW: 'new',
  OLD: 'old',
  POSITIVE: 'positive',
  NEGATIVE: 'negative',
  WITH_PHOTO: 'with-photo',
} as const;

export function SortingModalConnected({
  visible,
  onClose,
  onSelect,
  title,
  closeLabel,
  options,
}: SortingModalProps) {
  const { i18n } = useLingui();

  const defaultOptions = React.useMemo<SortingOptionItem[]>(
    () => [
      { id: DEFAULT_OPTION_IDS.NEW, label: i18n._(t`Новые`) },
      { id: DEFAULT_OPTION_IDS.OLD, label: i18n._(t`Старые`) },
      { id: DEFAULT_OPTION_IDS.POSITIVE, label: i18n._(t`Положительные`) },
      { id: DEFAULT_OPTION_IDS.NEGATIVE, label: i18n._(t`Отрицательные`) },
      { id: DEFAULT_OPTION_IDS.WITH_PHOTO, label: i18n._(t`С фото`) },
    ],
    [i18n],
  );

  return (
    <SortingModalScreen
      visible={visible}
      title={title ?? i18n._(t`Сортировать по`)}
      closeLabel={closeLabel ?? i18n._(t`Закрыть`)}
      options={options ?? defaultOptions}
      onClose={onClose}
      onSelect={(id) => {
        onSelect(id);
        onClose();
      }}
    />
  );
}
