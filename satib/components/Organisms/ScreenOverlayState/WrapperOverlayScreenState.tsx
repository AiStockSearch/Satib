import React from 'react';
import { StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

import { AppStateSurface } from '@/components/Molecules/AppStateSurface';
import type { CtaButtonVariant } from '@/components/Molecules/CtaButton/CtaButton.types';
import { HomeRefreshOverlay } from '@/components/Organisms/HomeRefreshOverlay';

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


const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
})

import { View } from 'react-native';

export type CustomStyles = { height: number, width: number, backgroundColor: string }
export type modeTypes = 'refreshing' | 'initialLoading' | 'error' | 'empty' | 'none'

export const WrapperAnimatedState = ({ children, component, customStyles }: { children: React.ReactNode, component: React.ReactNode, customStyles?: CustomStyles }) => {
  return (
    <Animated.View
      entering={FadeIn.duration(320)}
      exiting={FadeOut.duration(320)}
      style={[{
        pointerEvents: 'none',
      },
        customStyles
      ]}>
      {children}
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, }}>
        {component}
      </View>
    </Animated.View>
  )
}


export const WrapperOverlayScreenState = ({ children, mode, title, customStyles }: {
  children: React.ReactNode,
  mode: modeTypes,
  title: {
    initialLoading: {
      title: string;
      subtitle: string;
    },
    error: {
      title: string;
      subtitle: string;
    },
    empty: {
      title: string;
      subtitle: string;
    },
  },
  customStyles?: CustomStyles
}) => {
  switch (true) {
    case mode === 'refreshing':
      return (
        <>
          <HomeRefreshOverlay />
          {children}
        </>
      )
    case mode === 'initialLoading':
      return (
        <WrapperAnimatedState
          children={children}
          customStyles={customStyles}
          component={<AppStateSurface
            status='loading'
            title={title.initialLoading.title}
            subtitle={title.initialLoading.subtitle}
            testID='screen-overlay-initial-loading'
          />} />
      )
    case mode === 'error':
      return (
        <WrapperAnimatedState
          children={children}
          customStyles={customStyles}
          component={<AppStateSurface
            status='error'
            title={title.error.title}
            subtitle={title.error.subtitle}
            testID='screen-overlay-error'
          />} />
      )
    case mode === 'empty':
      return (
        <WrapperAnimatedState
          children={children}
          customStyles={customStyles}
          component={<AppStateSurface
            status='empty'
            title={title.empty.title}
            subtitle={title.empty.subtitle}
            testID='screen-overlay-empty'
          />} />
      )
  }
  return <>{children}</>
}

