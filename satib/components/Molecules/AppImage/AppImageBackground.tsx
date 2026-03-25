import React, { forwardRef } from 'react';
import type { ImageSourcePropType, StyleProp, ViewStyle } from 'react-native';
import { StyleSheet, View } from 'react-native';

import { AppImage } from './AppImage';
import type { AppImageProps } from './AppImage';

type AppImageBackgroundProps = Omit<AppImageProps, 'containerStyle' | 'imageStyle' | 'source'> & {
  source?: ImageSourcePropType;
  style?: StyleProp<ViewStyle>;
  imageStyle?: AppImageProps['imageStyle'];
  children?: React.ReactNode;
};

export const AppImageBackground = forwardRef<React.ElementRef<typeof AppImage>, AppImageBackgroundProps>(
  function AppImageBackground({ source, style, imageStyle, children, ...rest }, ref) {
    return (
      <View style={[styles.root, style]}>
        <AppImage
          ref={ref}
          source={source}
          containerStyle={styles.imageLayer}
          imageStyle={[styles.imageLayer, imageStyle]}
          {...rest}
        />
        <View pointerEvents='box-none' style={styles.contentLayer}>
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
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  contentLayer: {
    position: 'relative',
    zIndex: 1,
  },
});
