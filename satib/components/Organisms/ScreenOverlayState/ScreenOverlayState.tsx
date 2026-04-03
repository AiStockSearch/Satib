import React, { memo } from 'react';
import { StyleSheet } from 'react-native';

import { HomeGlobalEmptyState } from '@/components/Organisms/HomeGlobalEmptyState';
import { HomeInitialLoadingState } from '@/components/Organisms/HomeInitialLoadingState';
import { HomeRefreshOverlay } from '@/components/Organisms/HomeRefreshOverlay';
import { HOME_HEADER_CHROME_BG, HOME_HEADER_CHROME_FG } from '@/screens/Home/constants/homeChrome';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

export type ScreenOverlayCopy = {
  emptyTitle: string;
  emptySubtitle: string;
  initialLoadingTitle: string;
  initialLoadingSubtitle: string;
};

export type ScreenOverlayMode = 'none' | 'empty' | 'initialLoading' | 'refreshing';

export type ScreenOverlayStateProps = {
  mode: ScreenOverlayMode;
  copy: ScreenOverlayCopy;
  onRetry?: () => void;
  children: React.ReactNode;
};

export const ScreenOverlayState = memo(function ScreenOverlayState({ mode, copy, onRetry, children }: ScreenOverlayStateProps) {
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
          backgroundColor: HOME_HEADER_CHROME_BG,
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
        <HomeGlobalEmptyState onRetry={onRetry} title={copy.emptyTitle} subtitle={copy.emptySubtitle} />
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

