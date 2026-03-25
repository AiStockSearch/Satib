import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { useLingui } from '@lingui/react';
import { Trans, t } from '@lingui/macro';
import { Pressable, StyleSheet } from 'react-native';

import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';
import type { AppStackParamList } from '@/navigation/types';
import { ms, s, vs } from '@/utils/scale';

type Props = NativeStackScreenProps<AppStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const { i18n } = useLingui();

  const detailsTitleFromHome = i18n._(t`Из Home`);
  const openDetailsButtonLabel = i18n._(t`Открыть Details`);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        <Trans>Главная</Trans>
      </Text>
      <View style={styles.separator} lightColor='rgb(238,238,238)' darkColor='hsla(0, 0%, 100%, 0.1)' />
      <EditScreenInfo path='screens/HomeScreen.tsx' />

      <Pressable
        accessibilityRole='button'
        style={styles.button}
        onPress={() =>
          navigation.navigate('Details', {
            itemId: '42',
            title: detailsTitleFromHome,
          })
        }
      >
        <Text style={styles.buttonText}>{openDetailsButtonLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: ms(20),
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: vs(30),
    height: vs(1),
    width: '80%',
  },
  button: {
    borderRadius: ms(10),
    paddingHorizontal: s(16),
    paddingVertical: vs(12),
    backgroundColor: 'rgb(46,120,183)',
    marginTop: vs(12),
  },
  buttonText: {
    color: 'white',
    fontWeight: '700',
  },
});
