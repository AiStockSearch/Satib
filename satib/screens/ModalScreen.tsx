import { StatusBar } from 'expo-status-bar';
import { Platform, StyleSheet } from 'react-native';
import { Trans } from '@lingui/macro';

import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';
import { ms, vs } from '@/utils/scale';

export function ModalScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        <Trans>Modal</Trans>
      </Text>
      <View style={styles.separator} lightColor='#eee' darkColor='rgba(255,255,255,0.1)' />
      <EditScreenInfo path='screens/ModalScreen.tsx' />

      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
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
});
