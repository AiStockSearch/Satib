import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import type { ListingCharacteristicModel } from '../../ListingDetailsContent.types';
import { useListingDetailsSharedStyles } from '../useListingDetailsSharedStyles';
import type { ListingDetailsSectionHeaderAction } from '../ListingDetailsSectionHeader';
import { ListingDetailsSectionHeader } from '../ListingDetailsSectionHeader';

type Props = {
  sectionTitle: string;
  showAllLabel: string;
  collapseLabel: string;
  characteristics: ListingCharacteristicModel[];
  isExpanded: boolean;
  onPressAllCharacteristics: () => void;
  headerAction?: ListingDetailsSectionHeaderAction;
};

export const ListingDetailsCharacteristicsSection = memo(function ListingDetailsCharacteristicsSection({
  sectionTitle,
  showAllLabel,
  collapseLabel,
  characteristics,
  isExpanded,
  onPressAllCharacteristics,
  headerAction,
}: Props) {
  const safeCharacteristics = characteristics ?? [];
  const theme = useTheme<AppRestyleTheme>();
  const shared = useListingDetailsSharedStyles();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        characteristicsTitle: { fontSize: s(16), lineHeight: vs(16), color: theme.colors.listingDetailsTextPrimary },
        characteristicsTable: { marginTop: vs(8), gap: vs(6), marginBottom: vs(8) },
        characteristicsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: s(8) },
        characteristicsLabel: {
          color: theme.colors.listingDetailsTextSecondary,
          flex: 1,
          fontSize: 14,
          letterSpacing: -0.2,
          lineHeight: vs(18),
        },
        characteristicsValue: {
          color: theme.colors.listingDetailsTextPrimary,
          flex: 1,
          textAlign: 'right',
          fontSize: 14,
          letterSpacing: -0.2,
          lineHeight: vs(18),
        },
      }),
    [theme]
  );

  const visibleCharacteristics = isExpanded ? safeCharacteristics : safeCharacteristics.slice(0, 6);
  const hasHiddenCharacteristics = safeCharacteristics.length > 6;

  return (
    <View style={shared.section}>
      <ListingDetailsSectionHeader title={sectionTitle} titleTextStyle={styles.characteristicsTitle} action={headerAction} />
      <View style={styles.characteristicsTable}>
        {visibleCharacteristics.map((item) => (
          <View key={item.id} style={styles.characteristicsRow}>
            <Typography variant='body' style={styles.characteristicsLabel}>{item.label}</Typography>
            <Typography variant='body' style={styles.characteristicsValue}>{item.value}</Typography>
          </View>
        ))}
      </View>
      {hasHiddenCharacteristics || isExpanded ? (
        <Pressable onPress={onPressAllCharacteristics}>
          <Typography variant='caption' style={shared.linkText}>
            {isExpanded ? collapseLabel : showAllLabel}
          </Typography>
        </Pressable>
      ) : null}
    </View>
  );
});
