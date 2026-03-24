import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Typography } from '@/components/Typography';
import { s, vs } from '@/utils/scale';

import { listingDetailsSharedStyles } from './ListingDetailsShared.styles';

function formatDescription(description: string, expanded: boolean): string {
  if (expanded) return description;
  if (description.length <= 220) return description;
  return `${description.slice(0, 220)}...`;
}

type Props = {
  description: string;
  isDescriptionExpanded: boolean;
  onToggleDescription: () => void;
};

export const ListingDetailsDescriptionSection = memo(function ListingDetailsDescriptionSection({
  description,
  isDescriptionExpanded,
  onToggleDescription,
}: Props) {
  return (
    <View style={[listingDetailsSharedStyles.section,{gap: vs(6)}]}>
      <Typography weight='bold' style={styles.descriptionTitle}>Описание</Typography>
      <Typography weight='light' style={styles.description}>
        {formatDescription(description, isDescriptionExpanded)}
      </Typography>
      <Pressable onPress={onToggleDescription}>
        <Typography variant='caption' style={listingDetailsSharedStyles.linkText}>
          {isDescriptionExpanded ? 'Свернуть' : 'Читать полностью'}
        </Typography>
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  descriptionTitle: { fontSize: s(16), lineHeight: vs(16), color: '#232325' },
  description: { lineHeight: vs(16), fontSize: s(14),color: '#232325',letterSpacing: -0.25 },
});
