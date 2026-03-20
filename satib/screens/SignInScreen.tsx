import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { Trans } from '@lingui/macro';
import { Text, View } from '@/components/Themed';
import { useAuth } from '@/navigation/auth/AuthContext';
import type { AuthStackParamList } from '@/navigation/types';
import { ms, s, vs } from '@/utils/scale';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignIn'>;

export function SignInScreen(_props: Props) {
  const { signIn } = useAuth();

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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(20),
  },
  title: {
    fontSize: ms(22),
    fontWeight: '700',
    marginBottom: vs(12),
  },
  subtitle: {
    textAlign: 'center',
    opacity: 0.8,
    marginBottom: vs(18),
  },
  button: {
    borderRadius: ms(10),
    paddingHorizontal: s(16),
    paddingVertical: vs(12),
    backgroundColor: '#2e78b7',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
