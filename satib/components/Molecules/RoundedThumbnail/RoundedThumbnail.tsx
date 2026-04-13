import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppImage } from '@/components/Molecules/AppImage';

import type { RoundedThumbnailProps } from './RoundedThumbnail.types';

export const RoundedThumbnail = memo(function RoundedThumbnail({
  source,
  width,
  height,
  borderRadius,
  children,
  testID,
}: RoundedThumbnailProps) {
  return (
    <View style={[styles.wrap, { width, height, borderRadius }]} testID={testID}>
      <AppImage source={source} containerStyle={styles.image} imageStyle={styles.image}  contentFit='cover' />
      {children ? (
        <View style={styles.overlay} pointerEvents='box-none'>
          {children}
        </View>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
    position: 'relative',
    borderRadius:8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
});
