import React, { memo, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from '@shopify/restyle';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

import { AppStateSurface } from '@/components/Molecules/AppStateSurface';
import { HomeRefreshOverlay } from '@/components/Organisms/HomeRefreshOverlay';
import type { CtaButtonVariant } from '@/components/Molecules/CtaButton/CtaButton.types';
import type { AppRestyleTheme } from '@/theme';
import { colors as colorsConstants } from '@/constants/Colors';

export type ScreenOverlayCopy = {
  emptyTitle: string;
  emptySubtitle: string;
  initialLoadingTitle: string;
  initialLoadingSubtitle: string;
  /** Подпись основной кнопки на пустом оверлее (по умолчанию в HomeGlobalEmptyState — «Обновить»). */
  emptyActionLabel?: string;
  emptyActionVariant?: CtaButtonVariant;
  emptyActionTestID?: string;
  /** Заголовок/подзаголовок при `mode === 'error'` (например ошибка первичной загрузки). */
  errorTitle?: string;
  errorSubtitle?: string;
  errorActionLabel?: string;
  errorActionVariant?: CtaButtonVariant;
  errorActionTestID?: string;
};

export type ScreenOverlayMode = 'none' | 'empty' | 'initialLoading' | 'refreshing' | 'error';

export type ScreenOverlayStateProps = {
  mode: ScreenOverlayMode;
  copy: ScreenOverlayCopy;
  onRetry?: () => void;
  overlayBackgroundColor?: string;
  backAction?: {
    label: string;
    onPress: () => void;
    testID?: string;
  };
  children: React.ReactNode;
};

export const ScreenOverlayState = memo(function ScreenOverlayState({
  mode,
  copy,
  onRetry,
  overlayBackgroundColor,
  children,
}: ScreenOverlayStateProps) {
  const overlayCanvasBg = overlayBackgroundColor ?? colorsConstants.mainColor.background;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        wrap: {
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        },
      }),
    [],
  );

  if (mode === 'none') return (<>{children}</>);

  if (mode === 'refreshing') {
    return (
      <>
        {children}
        <Animated.View
          testID='screen-overlay-refreshing'
          pointerEvents='none'
          entering={FadeIn.duration(320)}
          exiting={FadeOut.duration(320)}
          style={[
            styles.wrap,
            {
              zIndex: 1000,
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
            },
          ]}
        >
          <HomeRefreshOverlay />
        </Animated.View>
      </>

    );
  }

  if (mode === 'initialLoading') {
    return (
      <>
        {children}
        <Animated.View entering={FadeIn.duration(320)} exiting={FadeOut.duration(320)} style={[styles.wrap, {
          zIndex: 1000,
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: overlayCanvasBg,
        }]}>
          <AppStateSurface
            status='loading'
            title={copy.initialLoadingTitle}
            subtitle={copy.initialLoadingSubtitle}
            testID='screen-overlay-initial-loading'
          />
        </Animated.View>
      </>
    );
  }

  if (mode === 'error') {
    const title = copy.errorTitle ?? copy.emptyTitle;
    const subtitle = copy.errorSubtitle ?? copy.emptySubtitle;
    return (
      <>
        {children}
        <Animated.View entering={FadeIn.duration(320)} exiting={FadeOut.duration(320)} style={[styles.wrap, {
          zIndex: 1000,
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: overlayCanvasBg,
        }]}>
          <AppStateSurface
            status='error'
            title={title}
            subtitle={subtitle}
            testID='screen-overlay-error'
            retryAction={
              onRetry
                ? {
                    label: copy.errorActionLabel ?? copy.emptyActionLabel ?? 'Обновить',
                    onPress: onRetry,
                    testID: copy.errorActionTestID ?? copy.emptyActionTestID,
                    variant: copy.errorActionVariant ?? copy.emptyActionVariant,
                  }
                : undefined
            }
            illustration={
              null
            }
          />
        </Animated.View>
      </>
    );
  }

  // empty
  return (
    <>
      {children}
      <Animated.View entering={FadeIn.duration(320)} exiting={FadeOut.duration(320)} style={[styles.wrap, {
        zIndex: 1000,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: overlayCanvasBg,
      }]}>
        <AppStateSurface
          status='empty'
          title={copy.emptyTitle}
          subtitle={copy.emptySubtitle}
          testID='screen-overlay-empty'
          retryAction={
            onRetry
              ? {
                  label: copy.emptyActionLabel ?? 'Обновить',
                  onPress: onRetry,
                  testID: copy.emptyActionTestID,
                  variant: copy.emptyActionVariant,
                }
              : undefined
          }
          illustration={
            null
          }
        />
      </Animated.View>
    </>
  );
});

