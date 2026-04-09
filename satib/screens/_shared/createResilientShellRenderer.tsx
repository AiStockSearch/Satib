import React from 'react';

import {
  ResilientBlockShell,
  type ResilientBlockShellPolicy,
  type ResilientBlockShellStatus,
} from '@/components/Organisms/ResilientBlockShell';

export function createResilientShellRenderer(params: {
  blockId: string;
  loaderColor: string;
  loadingMinHeight?: number;
  status: ResilientBlockShellStatus;
  renderContent: () => React.ReactElement;
  emptyPolicy?: ResilientBlockShellPolicy;
  errorPolicy?: ResilientBlockShellPolicy;
  renderEmpty?: () => React.ReactElement;
  renderError?: () => React.ReactElement;
}): () => React.ReactElement | null {
  return () => (
    <ResilientBlockShell
      blockId={params.blockId}
      loaderColor={params.loaderColor}
      loadingMinHeight={params.loadingMinHeight}
      status={params.status}
      emptyPolicy={params.emptyPolicy}
      errorPolicy={params.errorPolicy}
      renderEmpty={params.renderEmpty}
      renderError={params.renderError}
      renderContent={params.renderContent}
    />
  );
}

