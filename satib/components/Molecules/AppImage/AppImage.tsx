import React, { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { Image as ExpoImage } from 'expo-image';
import type { ImageProps as ExpoImageProps } from 'expo-image';
import type { ImageSourcePropType, StyleProp, ViewStyle } from 'react-native';
import { AppRestyleTheme } from '@/theme';
import { useTheme } from '@shopify/restyle';

type AppImageStatus = 'loading' | 'success' | 'error';

import { FALLBACK_IMAGE } from '@/constants/favorites';

function isValidImageSource(source: ImageSourcePropType): boolean {
  if (!source) return false;
  if (typeof source === 'number') return true;
  if (Array.isArray(source)) return source.length > 0;
  // React Native image source object: { uri?: string }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const uri = (source as any)?.uri;
  if (typeof uri !== 'string') return false;
  return uri.trim().length > 0;
}

export type AppImageProps = Omit<ExpoImageProps, 'source' | 'style'> & {
  source?: ImageSourcePropType | ImageSourcePropType[];
  fallbackSource?: ImageSourcePropType;
  containerStyle?: StyleProp<ViewStyle>;
  imageStyle?: ExpoImageProps['style'];
  backgroundColor?: string;
  borderRadius?: number;
  loaderColor?: string;
  errorColor?: string;
  showStatusLabel?: boolean;
  statusLabelMap?: Partial<Record<AppImageStatus, string>>;
  renderLoading?: () => React.ReactNode;
  renderError?: () => React.ReactNode;
  renderFallback?: () => React.ReactNode;
  onStatusChange?: (status: AppImageStatus) => void;
  onPress?: () => void;
  carouselTapBehavior?: 'next' | 'none';
};

export const AppImage = forwardRef<React.ElementRef<typeof ExpoImage>, AppImageProps>(function AppImage(
  {
    source,
    fallbackSource: fallbackSourceProp,
    containerStyle,
    imageStyle,
    backgroundColor = 'rgb(241,242,244)',
    borderRadius = 0,
    loaderColor = 'rgb(88,173,234)',
    errorColor = 'rgb(214,69,69)',
    showStatusLabel = false,
    statusLabelMap,
    renderLoading,
    renderError,
    renderFallback,
    onStatusChange,
    onPress,
    carouselTapBehavior = 'next',
    onLoadStart,
    onLoad,
    onError,
    ...rest
  },
  ref
) {
  const [status, setStatus] = useState<AppImageStatus>('loading');
  const [useFallback, setUseFallback] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const fade = useRef(new Animated.Value(1)).current;
  const { colors } = useTheme<AppRestyleTheme>();
  
  backgroundColor = colors.homeOfferGridImagePlaceholderBg;

  const fallbackSource = fallbackSourceProp ?? FALLBACK_IMAGE;

  const statusLabel = useMemo(() => {
    if (!showStatusLabel) return null;
    const defaults: Record<AppImageStatus, string> = {
      loading: 'Загрузка...',
      success: '',
      error: 'Не удалось загрузить изображение',
    };
    const value = statusLabelMap?.[status] ?? defaults[status];
    return value || null;
  }, [showStatusLabel, status, statusLabelMap]);

  const normalizedSources = useMemo(() => {
    if (Array.isArray(source)) {
      const filtered = source.filter(isValidImageSource);
      return filtered;
    }
    return source && isValidImageSource(source) ? [source] : [];
  }, [source]);
  const hasCarousel = normalizedSources.length > 1;

  useEffect(() => {
    setCurrentIndex(0);
    setUseFallback(false);
  }, [source]);

  useEffect(() => {
    setUseFallback(false);
  }, [currentIndex]);

  const updateStatus = useCallback(
    (nextStatus: AppImageStatus) => {
      setStatus(nextStatus);
      onStatusChange?.(nextStatus);
    },
    [onStatusChange]
  );

  const resolvedSource = useMemo(() => {
    const activeSource = normalizedSources[currentIndex];
    if (!activeSource) return fallbackSource;
    if (useFallback) return fallbackSource;
    return activeSource;
  }, [currentIndex, fallbackSource, normalizedSources, useFallback]);

  const resolvedSourceKey = useMemo(() => {
    if (!resolvedSource) return 'none';
    if (typeof resolvedSource === 'number') return `${useFallback ? 'fallback' : 'primary'}:${resolvedSource}`;
    if (Array.isArray(resolvedSource)) return `${useFallback ? 'fallback' : 'primary'}:array:${currentIndex}`;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const uri = (resolvedSource as any)?.uri;
    return `${useFallback ? 'fallback' : 'primary'}:${String(uri ?? currentIndex)}`;
  }, [currentIndex, resolvedSource, useFallback]);

  const onPressNext = useCallback(() => {
    if (!hasCarousel) return;
    Animated.timing(fade, {
      toValue: 0,
      duration: 120,
      useNativeDriver: true,
    }).start(() => {
      setCurrentIndex((prev) => (prev + 1) % normalizedSources.length);
      Animated.timing(fade, {
        toValue: 1,
        duration: 180,
        useNativeDriver: true,
      }).start();
    });
  }, [fade, hasCarousel, normalizedSources.length]);

  const pressHandler = useMemo(() => {
    if (onPress) return onPress;
    if (hasCarousel && carouselTapBehavior === 'next') return onPressNext;
    return undefined;
  }, [carouselTapBehavior, hasCarousel, onPress, onPressNext]);

  return (
    <Pressable
      onPress={pressHandler}
      disabled={!pressHandler}
      style={[styles.container, { backgroundColor, borderRadius }, containerStyle]}
    >
      {resolvedSource ? (
        <Animated.View style={[styles.imageWrap, { opacity: fade }]}>
          <ExpoImage
            ref={ref}
            key={resolvedSourceKey}
            source={resolvedSource}
            style={[styles.image, { borderRadius }, imageStyle]}
            onLoadStart={() => {
              updateStatus('loading');
              onLoadStart?.();
            }}
            onLoad={(event) => {
              updateStatus('success');
              onLoad?.(event);
            }}
            onError={(event) => {
              if (!useFallback && fallbackSource) {
                setUseFallback(true);
                updateStatus('loading');
              } else {
                updateStatus('error');
              }
              onError?.(event);
            }}
            {...rest}
          />
        </Animated.View>
      ) : null}

      {status === 'loading' ? (
        renderLoading ? (
          <>{renderLoading()}</>
        ) : (
          <View style={styles.centerOverlay}>
            <ActivityIndicator color={loaderColor} size='small' />
          </View>
        )
      ) : null}

      {status === 'error' ? (
        renderError ? (
          <>{renderError()}</>
        ) : renderFallback ? (
          <>{renderFallback()}</>
        ) : (
          <View style={styles.centerOverlay}>
            <View style={[styles.errorDot, { backgroundColor: errorColor }]} />
          </View>
        )
      ) : null}

      {hasCarousel ? (
        <View style={styles.dotsRow}>
          {normalizedSources.map((_, idx) => (
            <View key={`dot-${idx}`} style={[styles.dot, idx === currentIndex ? styles.dotActive : null]} />
          ))}
        </View>
      ) : null}

      {statusLabel ? (
        <View style={styles.statusLabelWrap} pointerEvents='none'>
          <View style={styles.statusLabelBg}>
            <Text style={styles.statusLabelText}>{statusLabel}</Text>
          </View>
        </View>
      ) : null}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageWrap: {
    width: '100%',
    height: '100%',
  },
  centerOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusLabelWrap: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 8,
  },
  statusLabelBg: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: 'hsla(0, 0%, 0%, 0.55)',
  },
  statusLabelText: {
    fontSize: 11,
    color: 'white',
  },
  dotsRow: {
    position: 'absolute',
    bottom: 8,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.22)',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(200, 200, 200, 0.8)',
  },
  dotActive: {
    backgroundColor: '#FFFFFF',
  },
});
