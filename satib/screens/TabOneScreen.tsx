import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';
import type { AppStackParamList, RootTabsParamList } from '@/navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<RootTabsParamList, 'TabOne'>,
  NativeStackScreenProps<AppStackParamList>
>;

export function TabOneScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tab One</Text>
      <View style={styles.separator} lightColor='#eee' darkColor='rgba(255,255,255,0.1)' />
      <EditScreenInfo path='screens/TabOneScreen.tsx' />

      <Pressable
        accessibilityRole='button'
        style={styles.button}
        onPress={() => navigation.navigate('Details', { itemId: '42', title: 'Из Tab One' })}
      >
        <Text style={styles.buttonText}>Открыть Details (params)</Text>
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
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
  button: {
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#2e78b7',
    marginTop: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
