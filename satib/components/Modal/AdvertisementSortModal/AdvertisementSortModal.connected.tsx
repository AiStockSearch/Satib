import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { SortingModalConnected } from '../SortingModal/SortingModal.connected';
import type { SortingOptionItem } from '../SortingModal/SortingModal.types';
import { createAdvertisementSortModalStyles } from './AdvertisementSortModal.styles';
import type { AdvertisementSortModalProps } from './AdvertisementSortModal.types';

type SymbolViewName = React.ComponentProps<typeof SymbolView>['name'];
const SORT_OPTION_ORDER = ['new', 'old', 'price-asc', 'price-desc', 'popular', 'with-photo', 'reset'] as const;

function getOptionIconName(optionId: string): SymbolViewName {
  switch (optionId) {
    case 'new':
      return 'sparkles';
    case 'old':
      return 'clock';
    case 'with-photo':
      return 'photo';
    case 'reset':
      return 'arrow.counterclockwise';
    default:
      return 'line.3.horizontal.decrease.circle';
  }
}

import { colors as colorsConstants } from '@/constants/Colors';
export const AdvertisementSortModalConnected = memo(function AdvertisementSortModalConnected({
  visible,
  options,
  selectedId,
  onSelect,
  onClose,
  testIDPrefix = 'advertisement-sort-modal',
}: AdvertisementSortModalProps) {
  const { i18n } = useLingui();
  const styles = createAdvertisementSortModalStyles()
  const iconTint = colorsConstants.external.text;

  const sortingOptions = useMemo<SortingOptionItem[]>(
    () => {
      const optionsById = new Map(options.map((option) => [option.id, option]));
      const orderedIds = SORT_OPTION_ORDER.filter((id) => optionsById.has(id));
      const knownIds = new Set(orderedIds);
      const passthroughIds = options.filter((option) => !knownIds.has(option.id)).map((option) => option.id);

      return [...orderedIds, ...passthroughIds].map((id) => {
        const option = optionsById.get(id);
        if (!option) {
          return null;
        }

        return {
          id: option.id,
          label: option.label,
          icon: (
            <SymbolView
              name={getOptionIconName(option.id)}
              size={16}
              tintColor={iconTint}
              style={styles.icon}
            />
          ),
        };
      }).filter((option): option is SortingOptionItem => option !== null);
    },
    [iconTint, options, styles.icon],
  );

  const optionTestIDPrefix = `${testIDPrefix}-option`;
  const closeButtonTestID = `${testIDPrefix}-close-button`;

  return (
    <SortingModalConnected
      visible={visible}
      onClose={onClose}
      onSelect={onSelect}
      title={i18n._(t`Сортировка`)}
      closeLabel={i18n._(t`Закрыть`)}
      options={sortingOptions}
      selectedId={selectedId}
      optionTestIDPrefix={optionTestIDPrefix}
      closeButtonTestID={closeButtonTestID}
    />
  );
});
