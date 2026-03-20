import React, { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { SymbolView } from 'expo-symbols';

import { s, vs } from '@/utils/scale';

import type { AdvertisementHeaderProps } from './AdvertisementHeader.types';

const HEADER_HEIGHT = vs(52);
const HEADER_BACK_SIZE = s(44);

export const AdvertisementHeader = memo(function AdvertisementHeader({
  headerTitle,
  cartCount,
  onPressBack,
}: AdvertisementHeaderProps) {
  return (
    <View style={styles.header} testID='advertisement-header'>
      <Pressable
        accessibilityRole='button'
        testID='advertisement-back'
        onPress={onPressBack}
        style={styles.headerBack}
      >
        <SymbolView
          name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
          size={20}
          tintColor='rgba(0,0,0,0.9)'
        />
      </Pressable>

      <Text style={styles.headerTitle} numberOfLines={1}>
        {headerTitle}
      </Text>

      <View style={styles.cartWrap} testID='advertisement-cart'>
        <SymbolView name={'cart' as any} size={18} tintColor='rgba(0,0,0,0.65)' />
        <View style={styles.cartBadge}>
          <Text style={styles.cartBadgeText}>{cartCount}</Text>
        </View>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  header: {
    height: HEADER_HEIGHT,
    paddingHorizontal: s(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerBack: {
    width: HEADER_BACK_SIZE,
    height: HEADER_BACK_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'rgba(0,0,0,0.9)',
    flex: 1,
    textAlign: 'center',
  },
  cartWrap: {
    width: HEADER_BACK_SIZE,
    height: HEADER_BACK_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: 6,
    right: 2,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    backgroundColor: '#FF3B30',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
});

