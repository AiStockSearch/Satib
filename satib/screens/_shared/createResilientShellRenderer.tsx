import React from 'react';

import { ResilientBlockShell, type ResilientBlockShellStatus } from '@/components/Organisms/ResilientBlockShell';

export function createResilientShellRenderer(params: {
  blockId: string;
  loaderColor: string;
  loadingMinHeight?: number;
  status: ResilientBlockShellStatus;
  renderContent: () => React.ReactElement;
}): () => React.ReactElement | null {
  return () => (
    <ResilientBlockShell
      blockId={params.blockId}
      loaderColor={params.loaderColor}
      loadingMinHeight={params.loadingMinHeight}
      status={params.status}
      renderContent={params.renderContent}
    />
  );
}

