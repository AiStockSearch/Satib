import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import { useListingDetailsSharedStyles } from './useListingDetailsSharedStyles';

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
  const theme = useTheme<AppRestyleTheme>();
  const shared = useListingDetailsSharedStyles();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        descriptionTitle: { fontSize: s(16), lineHeight: vs(16), color: theme.colors.listingDetailsTextPrimary },
        description: {
          lineHeight: vs(16),
          fontSize: s(14),
          color: theme.colors.listingDetailsTextPrimary,
          letterSpacing: -0.25,
        },
      }),
    [theme]
  );

  return (
    <View style={[shared.section, { gap: vs(6) }]}>
      <Typography weight='bold' style={styles.descriptionTitle}>Описание</Typography>
      <Typography weight='light' style={styles.description}>
        {formatDescription(description, isDescriptionExpanded)}
      </Typography>
      <Pressable onPress={onToggleDescription}>
        <Typography variant='caption' style={shared.linkText}>
          {isDescriptionExpanded ? 'Свернуть' : 'Читать полностью'}
        </Typography>
      </Pressable>
    </View>
  );
});
