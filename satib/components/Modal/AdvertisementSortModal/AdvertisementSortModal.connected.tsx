import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { SymbolView } from 'expo-symbols';
import React, { memo, useMemo } from 'react';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';

import { SortingModalConnected } from '../SortingModal/SortingModal.connected';
import type { SortingOptionItem } from '../SortingModal/SortingModal.types';

import type { AdvertisementSortModalProps } from './AdvertisementSortModal.types';
import { createAdvertisementSortModalStyles } from './AdvertisementSortModal.styles';

type SymbolViewName = React.ComponentProps<typeof SymbolView>['name'];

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

export const AdvertisementSortModalConnected = memo(function AdvertisementSortModalConnected({
  visible,
  options,
  selectedId,
  onSelect,
  onClose,
  testIDPrefix = 'advertisement-sort-modal',
}: AdvertisementSortModalProps) {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createAdvertisementSortModalStyles(theme.colors), [theme.colors]);
  const iconTint = theme.colors.advertisementListItemTitleAccent;

  const sortingOptions = useMemo<SortingOptionItem[]>(
    () =>
      options.map((option) => ({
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
      })),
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
