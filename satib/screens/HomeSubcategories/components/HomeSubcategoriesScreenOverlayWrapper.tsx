import React from 'react';

import { AppStateSurface } from '@/components/Molecules/AppStateSurface';
import type { CtaButtonVariant } from '@/components/Molecules/CtaButton/CtaButton.types';
import { WrapperOverlayScreenState, type ScreenOverlayMode } from '@/components/Organisms/ScreenOverlayState/wrapper/WrapperOverlayScreenState';

type BackAction = {
  label: string;
  onPress: () => void;
  testID?: string;
};

type HomeSubcategoriesScreenOverlayWrapperProps = {
  mode: ScreenOverlayMode;
  copy: {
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
  onRetry?: () => void;
  backAction?: BackAction;
  children: React.ReactNode;
};

export function HomeSubcategoriesScreenOverlayWrapper({
  mode,
  copy,
  onRetry,
  backAction,
  children,
}: HomeSubcategoriesScreenOverlayWrapperProps) {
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
            backAction={backAction}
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
            backAction={backAction}
            illustration={null}
          />
        ),
      }}
    >
      {children}
    </WrapperOverlayScreenState>
  );
}
