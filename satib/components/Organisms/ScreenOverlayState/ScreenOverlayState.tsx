import React, { memo } from 'react';
import { StyleSheet } from 'react-native';

import { HomeGlobalEmptyState } from '@/components/Organisms/HomeGlobalEmptyState';
import { HomeInitialLoadingState } from '@/components/Organisms/HomeInitialLoadingState';
import { HomeRefreshOverlay } from '@/components/Organisms/HomeRefreshOverlay';
import type { CtaButtonVariant } from '@/components/Molecules/CtaButton/CtaButton.types';
import { HOME_HEADER_CHROME_BG, HOME_HEADER_CHROME_FG } from '@/constants/homeHeaderChrome';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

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
  backAction,
  children,
}: ScreenOverlayStateProps) {
  if (mode === 'none') return (<>{children}</>);

  if (mode === 'refreshing') {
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
        }]}>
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
          backgroundColor: HOME_HEADER_CHROME_BG,
        }]}>
          <HomeInitialLoadingState
            title={copy.initialLoadingTitle}
            subtitle={copy.initialLoadingSubtitle}
            subtitleColor={HOME_HEADER_CHROME_FG}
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
          backgroundColor: HOME_HEADER_CHROME_BG,
        }]}>
          <HomeGlobalEmptyState
            onRetry={onRetry}
            title={title}
            subtitle={subtitle}
            actionLabel={copy.errorActionLabel ?? copy.emptyActionLabel}
            actionVariant={copy.errorActionVariant ?? copy.emptyActionVariant}
            actionTestID={copy.errorActionTestID ?? copy.emptyActionTestID}
            backAction={backAction}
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
        backgroundColor: HOME_HEADER_CHROME_BG,
      }]}>
        <HomeGlobalEmptyState
          onRetry={onRetry}
          title={copy.emptyTitle}
          subtitle={copy.emptySubtitle}
          actionLabel={copy.emptyActionLabel}
          actionVariant={copy.emptyActionVariant}
          actionTestID={copy.emptyActionTestID}
          backAction={backAction}
        />
      </Animated.View>
    </>
  );
});

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: HOME_HEADER_CHROME_BG,
  },
});

