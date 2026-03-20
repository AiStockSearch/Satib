import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Trans } from '@lingui/macro';

import { Text, View } from '@/components/Themed';
import type { AppStackParamList } from '@/navigation/types';
import { ms, s, vs } from '@/utils/scale';

type Props = NativeStackScreenProps<AppStackParamList, 'CreateListing'>;

export function CreateListingScreen({ navigation }: Props) {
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(20),
  },
  title: {
    fontSize: ms(20),
    fontWeight: 'bold',
    marginBottom: vs(8),
  },
  subtitle: {
    opacity: 0.7,
    textAlign: 'center',
    marginBottom: vs(16),
  },
  button: {
    borderRadius: ms(10),
    paddingHorizontal: s(16),
    paddingVertical: vs(12),
    backgroundColor: '#2e78b7',
    marginTop: vs(12),
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
