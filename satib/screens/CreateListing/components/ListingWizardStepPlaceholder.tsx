import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import type { AppRestyleTheme } from '@/theme';
import { ms, s, vs } from '@/utils/scale';

type Props = {
  title: string;
  testID: string;
};

export function ListingWizardStepPlaceholder({ title, testID }: Props) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.wrap} testID={testID} accessibilityLabel={title}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.hint}>…</Text>
    </View>
  );
}

function createStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    wrap: {
      flex: 1,
      paddingHorizontal: s(20),
      paddingTop: vs(24),
      backgroundColor: colors.backgroundRegular,
    },
    title: {
      fontSize: ms(18),
      fontWeight: '600',
      color: colors.foregroundRegular,
      marginBottom: vs(8),
    },
    hint: {
      fontSize: ms(14),
      opacity: 0.65,
      color: colors.foregroundRegular,
    },
  });
}
