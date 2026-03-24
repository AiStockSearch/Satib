import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import { listingDetailsSharedStyles } from './ListingDetailsShared.styles';

type Props = {
  locationTitle: string;
  onPressOpenMap: () => void;
};

export const ListingDetailsLocationSection = memo(function ListingDetailsLocationSection({
  locationTitle,
  onPressOpenMap,
}: Props) {
  return (
    <View style={[listingDetailsSharedStyles.section,{gap: vs(6)}]}>
      <Typography weight='bold' style={styles.locationTitle}>Расположение</Typography>
      <Typography weight='light' style={styles.spaceTop8}>{locationTitle}</Typography>
      <Pressable onPress={onPressOpenMap}>
        <Typography style={listingDetailsSharedStyles.linkText}>Показать на карте</Typography>
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  locationTitle: { fontSize: s(16), lineHeight: vs(16), color: '#232325' },
  spaceTop8: { fontSize: s(14), lineHeight: vs(14) },
  locationCaption: {  color: 'rgba(0,0,0,0.5)', fontSize: s(14), lineHeight: vs(14) },
});
