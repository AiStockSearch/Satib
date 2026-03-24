import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

import { useListingDetailsSharedStyles } from './useListingDetailsSharedStyles';

type Props = {
  locationTitle: string;
  onPressOpenMap: () => void;
};

export const ListingDetailsLocationSection = memo(function ListingDetailsLocationSection({
  locationTitle,
  onPressOpenMap,
}: Props) {
  const theme = useTheme<AppRestyleTheme>();
  const shared = useListingDetailsSharedStyles();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        locationTitle: { fontSize: s(16), lineHeight: vs(16), color: theme.colors.listingDetailsTextPrimary },
        locationBody: {
          fontSize: s(14),
          lineHeight: vs(14),
          color: theme.colors.listingDetailsTextPrimary,
        },
      }),
    [theme]
  );

  return (
    <View style={[shared.section, { gap: vs(6) }]}>
      <Typography weight='bold' style={styles.locationTitle}>Расположение</Typography>
      <Typography weight='light' style={styles.locationBody}>{locationTitle}</Typography>
      <Pressable onPress={onPressOpenMap}>
        <Typography style={shared.linkText}>Показать на карте</Typography>
      </Pressable>
    </View>
  );
});
