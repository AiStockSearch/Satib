import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@shopify/restyle';

import { Trans } from '@lingui/macro';
import type { AppRestyleTheme } from '@/theme';
import { useAuth } from '@/navigation/auth/AuthContext';
import type { AuthStackParamList } from '@/navigation/types';
import { ms, s, vs } from '@/utils/scale';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignIn'>;

function createSignInStyles(colors: AppRestyleTheme['colors']) {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: s(20),
      backgroundColor: colors.backgroundRegular,
    },
    title: {
      fontSize: ms(22),
      fontWeight: '700',
      marginBottom: vs(12),
      color: colors.foregroundRegular,
    },
    subtitle: {
      textAlign: 'center',
      opacity: 0.8,
      marginBottom: vs(18),
      color: colors.foregroundRegular,
    },
    button: {
      borderRadius: ms(10),
      paddingHorizontal: s(16),
      paddingVertical: vs(12),
      backgroundColor: colors.authStubCtaBg,
    },
    buttonText: {
      color: colors.authStubCtaLabel,
      fontWeight: '700',
    },
  });
}

export function SignInScreen(_props: Props) {
  const { signIn } = useAuth();
  const theme = useTheme<AppRestyleTheme>();
  const styles = useMemo(() => createSignInStyles(theme.colors), [theme.colors]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        <Trans>Войти</Trans>
      </Text>
      <Text style={styles.subtitle}>
        <Trans>Это заглушка Auth-экрана. Нажми кнопку — попадёшь в App-стек.</Trans>
      </Text>
      <Pressable accessibilityRole='button' style={styles.button} onPress={signIn}>
        <Text style={styles.buttonText}>
          <Trans>Войти</Trans>
        </Text>
      </Pressable>
    </View>
  );
}
