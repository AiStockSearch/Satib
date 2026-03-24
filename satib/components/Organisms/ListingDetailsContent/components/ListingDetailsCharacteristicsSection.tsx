import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import type { ListingCharacteristicModel } from '../ListingDetailsContent.types';
import { listingDetailsSharedStyles } from './ListingDetailsShared.styles';

type Props = {
  characteristics: ListingCharacteristicModel[];
  isExpanded: boolean;
  onPressAllCharacteristics: () => void;
};

export const ListingDetailsCharacteristicsSection = memo(function ListingDetailsCharacteristicsSection({
  characteristics,
  isExpanded,
  onPressAllCharacteristics,
}: Props) {
  const visibleCharacteristics = isExpanded ? characteristics : characteristics.slice(0, 6);
  const hasHiddenCharacteristics = characteristics.length > 6;

  return (
    <View style={listingDetailsSharedStyles.section}>
      <Typography weight='bold' style={styles.characteristicsTitle}>Характеристики</Typography>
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
          <Typography variant='caption' style={listingDetailsSharedStyles.linkText}>
            {isExpanded ? 'Свернуть характеристики' : 'Все характеристики'}
          </Typography>
        </Pressable>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  characteristicsTitle: { fontSize: s(16), lineHeight: vs(16), color: '#232325' },
  characteristicsTable: { marginTop: vs(8), gap: vs(6),marginBottom: vs(8) },
  characteristicsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: s(8) },
  characteristicsLabel: { color: 'rgba(0,0,0,0.45)', flex: 1, fontSize: 14,letterSpacing: -0.2,lineHeight: vs(18) },
  characteristicsValue: { color: '#232325', flex: 1, textAlign: 'right', fontSize: 14,letterSpacing: -0.2,lineHeight: vs(18)   },
});
