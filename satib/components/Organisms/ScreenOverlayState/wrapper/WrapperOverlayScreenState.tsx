import React from 'react';
import { Dimensions, StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

import { AppStateSurface } from '@/components/Molecules/AppStateSurface';
import type { CtaButtonVariant } from '@/components/Molecules/CtaButton/CtaButton.types';
import { HomeRefreshOverlay } from '@/components/Organisms/HomeRefreshOverlay';
import { OverlayErrorBoundary } from './OverlayErrorBoundary';
import { colors as colorsConstants } from '@/constants/Colors';

export type ScreenOverlayMode = 'refreshing' | 'initialLoading' | 'error' | 'empty' | 'none';
export type ScreenOverlayCopy = {
  emptyTitle: string;
  emptySubtitle: string;
  initialLoadingTitle: string;
  initialLoadingSubtitle: string;
  emptyActionLabel?: string;
  emptyActionVariant?: CtaButtonVariant;
  emptyActionTestID?: string;
  errorTitle?: string;
  errorSubtitle?: string;
  errorActionLabel?: string;
  errorActionVariant?: CtaButtonVariant;
  errorActionTestID?: string;
};

type RenderSlot = React.ReactNode | (() => React.ReactNode);

type OverlayRenderers = {
  loading?: RenderSlot;    // сюда можно передать skeleton
  empty?: RenderSlot;
  error?: RenderSlot;
  refreshing?: RenderSlot;
};

type OverlayTitles = {
  initialLoading: { title: string; subtitle: string };
  error: { title: string; subtitle: string };
  empty: { title: string; subtitle: string };
};

type WrapperOverlayScreenStateProps = {
  children: React.ReactNode;
  mode: ScreenOverlayMode;
  title: OverlayTitles;
  customStyles?: ViewStyle;
  renderers?: OverlayRenderers;
  pointerEventsMode?: 'auto' | 'none';
  withErrorBoundary?: boolean;
  boundaryFallback?: React.ReactNode;
  onBoundaryError?: (error: Error, errorInfo: React.ErrorInfo) => void;
};

function resolveSlot(slot?: RenderSlot): React.ReactNode | null {
  if (!slot) return null;
  return typeof slot === 'function' ? slot() : slot;
}

function AnimatedOverlay({
  children,
  component,
  customStyles,
  pointerEventsMode = 'auto',
}: {
  children: React.ReactNode;
  component: React.ReactNode;
  customStyles?: ViewStyle;
  pointerEventsMode?: 'auto' | 'none';
}) {

  console.log('component', customStyles);
  return (
    <Animated.View
      entering={FadeIn.duration(320)}
      exiting={FadeOut.duration(320)}
      pointerEvents={pointerEventsMode}
      style={[styles.root, customStyles]}
    >
      {component}
      <View style={styles.overlay}>
        {children}
      </View>
    </Animated.View>
  );
}

export function WrapperOverlayScreenState({
  children,
  mode,
  title,
  customStyles,
  renderers,
  pointerEventsMode = 'auto',
  withErrorBoundary = true,
  boundaryFallback,
  onBoundaryError,
}: WrapperOverlayScreenStateProps) {
  const safeChildren = withErrorBoundary ? (
    <OverlayErrorBoundary fallback={boundaryFallback} onError={onBoundaryError}>
      {children}
    </OverlayErrorBoundary>
  ) : (
    children
  );

  if (mode === 'none') return <View style={customStyles}>{safeChildren}</View>;

  if (mode === 'refreshing') {
    return <>
      {safeChildren}
      <View style={{
        position: 'absolute',
        top: 10,
        left: '48%'
      }}>
        <HomeRefreshOverlay />
      </View>
    </>
  };

  if (mode === 'initialLoading') {
    const loadingNode = resolveSlot(renderers?.loading) ?? (
      <AppStateSurface
        status='loading'
        title={title.initialLoading.title}
        subtitle={title.initialLoading.subtitle}
        testID='screen-overlay-initial-loading'
      />
    );


    return (
      <AnimatedOverlay
        children={safeChildren}
        customStyles={customStyles}
        component={loadingNode}
        pointerEventsMode={pointerEventsMode}
      />
    );
  }

  if (mode === 'error') {
    const errorNode = resolveSlot(renderers?.error) ?? (
      <AppStateSurface
        status='error'
        title={title.error.title}
        subtitle={title.error.subtitle}
        testID='screen-overlay-error'
      />
    );

    return (
      <AnimatedOverlay
        children={safeChildren}
        customStyles={customStyles}
        component={errorNode}
        pointerEventsMode={pointerEventsMode}
      />
    );
  }


  // empty
  const emptyNode = resolveSlot(renderers?.empty) ?? (
    <AppStateSurface
      status='empty'
      title={title.empty.title}
      subtitle={title.empty.subtitle}
      testID='screen-overlay-empty'
    />
  );

  return (
    <AnimatedOverlay
      children={safeChildren}
      customStyles={customStyles}
      component={emptyNode}
      pointerEventsMode={pointerEventsMode}
    />
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'relative',
    flex: 1,
    width: Dimensions.get('window').width,
    backgroundColor: 'red'
  },
  overlay: {
    zIndex: 1000,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colorsConstants.mainColor.background,
  },
});