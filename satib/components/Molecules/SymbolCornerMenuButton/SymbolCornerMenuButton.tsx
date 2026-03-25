import React, { memo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { ms, s, vs } from '@/utils/scale';

import type { SymbolCornerMenuButtonProps } from './SymbolCornerMenuButton.types';

export const SymbolCornerMenuButton = memo(function SymbolCornerMenuButton({
  onPress,
  testID,
}: SymbolCornerMenuButtonProps) {
  return (
    <View style={styles.hitArea} testID={testID}>
      <TouchableOpacity
        accessibilityRole='button'
        onPress={onPress}
        hitSlop={ms(8)}
        style={styles.pressable}
      >
        <SymbolView name={'ellipsis' as any} size={16}  />
      </TouchableOpacity>
    </View>
  );
});

const styles = StyleSheet.create({
  hitArea: {
    width: s(28),
    height: s(28),
    alignItems: 'center',
    top: -vs(12),
    justifyContent: 'center',
    backgroundColor: 'hsla(210, 4%, 28%, 0.1)',
    borderRadius: 10,
  },
  pressable: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
