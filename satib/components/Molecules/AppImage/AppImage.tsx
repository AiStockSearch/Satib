import React, { forwardRef, useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Image as ExpoImage } from 'expo-image';
import type { ImageProps as ExpoImageProps } from 'expo-image';
import type { ImageSourcePropType, StyleProp, ViewStyle } from 'react-native';

type AppImageStatus = 'loading' | 'success' | 'error';

export type AppImageProps = Omit<ExpoImageProps, 'source' | 'style'> & {
  source?: ImageSourcePropType;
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
};

const DEFAULT_STATUS_LABEL_MAP: Record<AppImageStatus, string> = {
  loading: 'Загрузка...',
  success: '',
  error: 'Не удалось загрузить изображение',
};

export const AppImage = forwardRef<React.ElementRef<typeof ExpoImage>, AppImageProps>(function AppImage(
  {
    source,
    fallbackSource,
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
    onLoadStart,
    onLoad,
    onError,
    ...rest
  },
  ref
) {
  const [status, setStatus] = useState<AppImageStatus>('loading');
  const [useFallback, setUseFallback] = useState(false);
  const resolvedStatusLabelMap = useMemo(
    () => ({ ...DEFAULT_STATUS_LABEL_MAP, ...(statusLabelMap ?? {}) }),
    [statusLabelMap]
  );

  const updateStatus = useCallback(
    (nextStatus: AppImageStatus) => {
      setStatus(nextStatus);
      onStatusChange?.(nextStatus);
    },
    [onStatusChange]
  );

  const resolvedSource = useMemo(() => {
    if (useFallback && fallbackSource) return fallbackSource;
    return source;
  }, [fallbackSource, source, useFallback]);

  return (
    <View style={[styles.container, { backgroundColor, borderRadius }, containerStyle]}>
      {resolvedSource ? (
        <ExpoImage
          ref={ref}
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

      {showStatusLabel && resolvedStatusLabelMap[status] ? (
        <View style={styles.statusLabelWrap}>
          <View style={styles.statusLabelBg}>
            <Text style={styles.statusLabelText}>{resolvedStatusLabelMap[status]}</Text>
          </View>
        </View>
      ) : null}
    </View>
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
});
