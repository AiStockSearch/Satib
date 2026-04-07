import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { TextStyle } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { useTheme } from '@shopify/restyle';

import { Typography } from '@/components/Typography';
import type { AppRestyleTheme } from '@/theme';
import { s, vs } from '@/utils/scale';

export type ListingDetailsSectionHeaderAction = {
  label: string;
  onPress: () => void;
  testID?: string;
};

type Props = {
  title: string;
  titleTextStyle?: TextStyle;
  action?: ListingDetailsSectionHeaderAction;
};

export const ListingDetailsSectionHeader = memo(function ListingDetailsSectionHeader({ title, titleTextStyle, action }: Props) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: s(12) },
        title: { flex: 1, flexShrink: 1 },
        action: { flexDirection: 'row', alignItems: 'center', gap: s(6) },
        actionLabel: { color: theme.colors.listingDetailsLink },
      }),
    [theme.colors],
  );

  return (
    <View style={styles.row}>
      <Typography weight='bold' style={[styles.title, titleTextStyle]} numberOfLines={1} ellipsizeMode='tail'>
        {title}
      </Typography>
      {action ? (
        <Pressable
          onPress={action.onPress}
          accessibilityRole='button'
          testID={action.testID}
          hitSlop={vs(8)}
          style={styles.action}
        >
          <SymbolView name={'gearshape' as any} size={16} tintColor={theme.colors.listingDetailsLink} />
          <Typography variant='caption' weight='medium' style={styles.actionLabel}>
            {action.label}
          </Typography>
        </Pressable>
      ) : null}
    </View>
  );
});

