import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@shopify/restyle';
import { Trans } from '@lingui/macro';

import type { AppRestyleTheme } from '@/theme';
import type { AppStackParamList } from '@/navigation/types';
import { ms, s, vs } from '@/utils/scale';

type Props = NativeStackScreenProps<AppStackParamList, 'CreateListing'>;

function createCreateListingStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: s(20),
      backgroundColor: colors.backgroundRegular,
    },
    title: {
      fontSize: ms(20),
      fontWeight: 'bold',
      marginBottom: vs(8),
      color: colors.foregroundRegular,
    },
    subtitle: {
      opacity: 0.7,
      textAlign: 'center',
      marginBottom: vs(16),
      color: colors.foregroundRegular,
    },
    button: {
      borderRadius: ms(10),
      paddingHorizontal: s(16),
      paddingVertical: vs(12),
      backgroundColor: colors.authStubCtaBg,
      marginTop: vs(12),
    },
    buttonText: {
      color: colors.authStubCtaLabel,
      fontWeight: '700',
    },
  });
}

export function CreateListingScreen({ navigation }: Props) {
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createCreateListingStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        <Trans>Разместить объявление</Trans>
      </Text>
      <Text style={styles.subtitle}>
        <Trans>MVP экран-заглушка для центральной CTA.</Trans>
      </Text>

      <Pressable
        accessibilityRole='button'
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>
          <Trans>Закрыть</Trans>
        </Text>
      </Pressable>
    </View>
  );
}
