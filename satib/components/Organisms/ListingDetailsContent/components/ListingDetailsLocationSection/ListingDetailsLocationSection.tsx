import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import { withRuntimeSafeBlock } from '@/core/runtime';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import { useListingDetailsSharedStyles } from '../useListingDetailsSharedStyles';
import type { ListingDetailsSectionHeaderAction } from '../ListingDetailsSectionHeader';
import { ListingDetailsSectionHeader } from '../ListingDetailsSectionHeader';
import { colors as colorsConstants } from '@/constants/Colors';

type Props = {
  sectionTitle: string;
  addressPlaceholder: string;
  hintNoAddressButCoords: string;
  hintDefault: string;
  openMapLabel: string;
  mapUnavailableLabel: string;
  /** Строка адреса (уже с плейсхолдером, если с бэка пусто). */
  addressLine: string;
  /** Есть координаты для карты (даже без текста адреса). */
  hasCoordinates: boolean;
  onPressOpenMap: () => void;
  headerAction?: ListingDetailsSectionHeaderAction;
  hideOpenMapLink?: boolean;
};

const ListingDetailsLocationSectionBase = memo(function ListingDetailsLocationSection({
  sectionTitle,
  addressPlaceholder,
  hintNoAddressButCoords,
  hintDefault,
  openMapLabel,
  mapUnavailableLabel,
  addressLine,
  hasCoordinates,
  onPressOpenMap,
  headerAction,
  hideOpenMapLink,
}: Props) {
  const theme = useTheme<AppRestyleTheme>();
  const shared = useListingDetailsSharedStyles();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        locationTitle: { fontSize: s(16), lineHeight: vs(16), color: colorsConstants.mainColor.text },
        locationBody: {
          fontSize: s(14),
          lineHeight: vs(14),
          color: colorsConstants.mainColor.text,
        },
        hint: {
          fontSize: s(12),
          lineHeight: vs(12),
          color: colorsConstants.footerLink.text,
        },
        linkDisabled: {
          opacity: 0.45,
        },
      }),
    [theme]
  );

  const addressEmpty = addressLine.trim().length === 0;

  return (
    <View style={[shared.section, { gap: vs(8) }]}>
      <ListingDetailsSectionHeader title={sectionTitle} titleTextStyle={styles.locationTitle} action={headerAction} />
      <Typography weight='regular' style={styles.locationBody}>
        {addressEmpty ? addressPlaceholder : addressLine}
      </Typography>
      {addressEmpty && hasCoordinates ? (
        <Typography weight='light' style={styles.hint}>{hintNoAddressButCoords}</Typography>
      ) : (
        <Typography weight='light' style={styles.hint}>{hintDefault}</Typography>
      )}
      {hideOpenMapLink ? null : (
        <Pressable
          onPress={onPressOpenMap}
          accessibilityRole='link'
          disabled={!hasCoordinates}
          accessibilityState={{ disabled: !hasCoordinates }}
        >
          <Typography style={[shared.linkText, !hasCoordinates ? styles.linkDisabled : undefined]}>
            {hasCoordinates ? openMapLabel : mapUnavailableLabel}
          </Typography>
        </Pressable>
      )}
    </View>
  );
});

export const ListingDetailsLocationSection = withRuntimeSafeBlock(ListingDetailsLocationSectionBase, {
  blockName: 'ListingDetailsLocationSection',
});
