import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import type { AppStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<AppStackParamList, 'Details'>;

export function DetailsScreen({ navigation, route }: Props) {
  const { itemId, title } = route.params;

  useEffect(() => {
    navigation.setOptions({ title: title ?? `Item ${itemId}` });
  }, [itemId, navigation, title]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Details</Text>

      <Text style={styles.row}>itemId: {itemId}</Text>
      <Text style={styles.row}>title: {title ?? '(не задан)'} </Text>

      <Pressable
        accessibilityRole='button'
        style={styles.button}
        onPress={() =>
          navigation.setParams({ title: `Обновлено в ${new Date().toLocaleTimeString()}` })
        }
      >
        <Text style={styles.buttonText}>setParams: обновить title</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
  },
  row: {
    marginBottom: 6,
  },
  button: {
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#2e78b7',
    marginTop: 16,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
