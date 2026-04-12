import React from 'react';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';
import { SearchableListModalConnected } from '@/components/Modal/SearchableListModal';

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
  showCloseButton = true,
  options,
  selectedId,
  optionTestIDPrefix = 'sorting-modal-option',
  closeButtonTestID = 'sorting-modal-close-button',
  isLoading,
  errorText,
  emptyTitle,
  emptyDescription,
  retryLabel,
  onRetry,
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
    [i18n, i18n.locale],
  );

  return (
    <SearchableListModalConnected
      visible={visible}
      title={title ?? i18n._(t`Сортировать по`)}
      closeLabel={closeLabel ?? i18n._(t`Закрыть`)}
      showCloseButton={showCloseButton}
      searchEnabled={false}
      mode="single"
      loading={isLoading ?? false}
      errorText={errorText}
      emptyTitle={emptyTitle}
      emptyDescription={emptyDescription}
      retryLabel={retryLabel}
      onRetry={onRetry}
      items={(options ?? defaultOptions).map((option) => ({
        id: option.id,
        label: option.label,
        subtitle: option.subtitle,
        disabled: option.disabled,
        icon: option.icon,
        keywords: option.keywords,
      }))}
      selectedIds={selectedId ? [selectedId] : undefined}
      optionTestIDPrefix={optionTestIDPrefix}
      closeButtonTestID={closeButtonTestID}
      onClose={onClose}
      onChangeSelection={(ids) => {
        const id = ids[0];
        if (!id) return;
        onSelect(id);
      }}
    />
  );
}
