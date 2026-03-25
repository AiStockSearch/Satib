import { StatusBar } from 'expo-status-bar';
import React, { useMemo } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { Trans } from '@lingui/macro';

import EditScreenInfo from '@/components/EditScreenInfo';
import type { AppRestyleTheme } from '@/theme';
import { ms, vs } from '@/utils/scale';

function createModalScreenStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.backgroundRegular,
    },
    title: {
      fontSize: ms(20),
      fontWeight: 'bold',
      color: colors.foregroundRegular,
    },
    separator: {
      marginVertical: vs(30),
      height: vs(1),
      width: '80%',
      backgroundColor: colors.demoModalSeparatorLine,
    },
  });
}

export function ModalScreen() {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createModalScreenStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        <Trans>Modal</Trans>
      </Text>
      <View style={styles.separator} />
      <EditScreenInfo path='screens/ModalScreen.tsx' />

      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </View>
  );
}
