import React from 'react';

import { AppStateSurface } from '@/components/Molecules/AppStateSurface';
import type { CtaButtonVariant } from '@/components/Molecules/CtaButton/CtaButton.types';
import { WrapperOverlayScreenState, type ScreenOverlayMode } from '@/components/Organisms/ScreenOverlayState/wrapper/WrapperOverlayScreenState';
import { colors as colorsConstants } from '@/constants/Colors';
type OverlayCopy = {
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

type HomeScreenOverlayWrapperProps = {
  mode: ScreenOverlayMode;
  copy: OverlayCopy;
  onRetry?: () => void;
  children: React.ReactNode;
};

export function HomeScreenOverlayWrapper({ mode, copy, onRetry, children }: HomeScreenOverlayWrapperProps) {
  return (
    <WrapperOverlayScreenState
      mode={mode}
      withErrorBoundary
      title={{
        initialLoading: {
          title: copy.initialLoadingTitle,
          subtitle: copy.initialLoadingSubtitle,
        },
        error: {
          title: copy.errorTitle ?? copy.emptyTitle,
          subtitle: copy.errorSubtitle ?? copy.emptySubtitle,
        },
        empty: {
          title: copy.emptyTitle,
          subtitle: copy.emptySubtitle,
        },
      }}
      customStyles={mode==='refreshing' ? {
      } : {
        backgroundColor: colorsConstants.mainColor.background,
        width: '100%',
        flex:1
      }}
      renderers={{
        error: (
          <AppStateSurface
            status='error'
            title={copy.errorTitle ?? copy.emptyTitle}
            subtitle={copy.errorSubtitle ?? copy.emptySubtitle}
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
            illustration={null}
          />
        ),
        empty: (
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
            illustration={null}
          />
        ),
      }}
    >
      {children}
    </WrapperOverlayScreenState>
  );
}
