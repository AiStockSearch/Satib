import React, { forwardRef } from 'react';
import type { ImageSourcePropType, StyleProp, ViewStyle } from 'react-native';
import { StyleSheet, View } from 'react-native';

import { AppImage } from './AppImage';
import type { AppImageProps } from './AppImage';
import { Image } from 'expo-image';
import { s } from '@/utils/scale';

type AppImageBackgroundProps = Omit<AppImageProps, 'containerStyle' | 'imageStyle' | 'source'> & {
  source?: ImageSourcePropType;
  style?: StyleProp<ViewStyle>;
  imageStyle?: AppImageProps['imageStyle'];
  children?: React.ReactNode;
};

export const AppImageBackground = forwardRef<React.ElementRef<typeof AppImage>, AppImageBackgroundProps>(
  function AppImageBackground({ source, style, imageStyle, children, ...rest }, ref) {
    return (
      <View style={[style]}>
        <Image
          ref={ref}
          source={source}
          style={[styles.imageLayer, imageStyle]}
          {...rest}
        />
        <View pointerEvents='box-none' style={[styles.contentLayer]}>
          {children}
        </View>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  root: {
    position: 'relative',
    overflow: 'hidden',
  },
  imageLayer: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  contentLayer: {
    position: 'absolute',
    zIndex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: s(25),
  },
});
