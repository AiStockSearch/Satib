import React from 'react';
import { View } from 'react-native';

import { HomeBlockLoadingState } from '@/components/Organisms/HomeBlockLoadingState';

export type ResilientBlockShellStatus = {
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
};

export type ResilientBlockShellPolicy = 'hide' | 'render';

export type ResilientBlockShellProps = {
  blockId: string;
  status: ResilientBlockShellStatus;
  loaderColor: string;

  /** Если задано — фиксирует высоту лоадера для стабильного layout. */
  loadingHeight?: number;
  loadingMinHeight?: number;

  emptyPolicy?: ResilientBlockShellPolicy;
  errorPolicy?: ResilientBlockShellPolicy;

  renderContent: () => React.ReactElement;
  renderEmpty?: () => React.ReactElement;
  renderError?: () => React.ReactElement;
};

export function ResilientBlockShell({
  blockId,
  status,
  loaderColor,
  loadingHeight,
  loadingMinHeight,
  emptyPolicy = 'hide',
  errorPolicy = 'hide',
  renderContent,
  renderEmpty,
  renderError,
}: ResilientBlockShellProps): React.ReactElement | null {
  if (status.isLoading) {
    return (
      <HomeBlockLoadingState
        testID={`${blockId}-loading`}
        color={loaderColor}
        height={loadingHeight}
        minHeight={loadingMinHeight}
      />
    );
  }

  if (status.isError) {
    if (errorPolicy === 'hide') return null;
    const node = (renderError ?? renderEmpty)?.() ?? null;
    if (!node) return null;
    return <View testID={`${blockId}-error`}>{node}</View>;
  }

  if (status.isEmpty) {
    if (emptyPolicy === 'hide') return null;
    const node = renderEmpty?.() ?? null;
    if (!node) return null;
    return <View testID={`${blockId}-empty`}>{node}</View>;
  }

  return renderContent();
}

