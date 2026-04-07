import React, { createContext, useContext, useMemo, useReducer } from 'react';

import { ListingWizardProvider, type ListingWizardState, type LocalMediaItemId } from '@/features/listing-wizard';

type PublishStatus = 'idle' | 'uploading' | 'failed' | 'success';

type UploadedMediaRef = {
  serverId: string;
  kind: 'photo' | 'video';
};

export type CreateListingPublishState = {
  status: PublishStatus;
  errorMessage: string | null;
  uploadedById: Record<LocalMediaItemId, UploadedMediaRef>;
  failedById: Record<LocalMediaItemId, string>;
};

type CreateListingPublishAction =
  | { type: 'PUBLISH_RESET' }
  | { type: 'PUBLISH_START' }
  | { type: 'PUBLISH_FAIL'; message: string }
  | { type: 'PUBLISH_SUCCESS' }
  | {
      type: 'PUBLISH_MERGE_UPLOAD_RESULTS';
      uploadedById: Record<LocalMediaItemId, UploadedMediaRef>;
      failedById: Record<LocalMediaItemId, string>;
    }
  | { type: 'PUBLISH_CLEAR_FAILED' };

function reducer(_state: CreateListingPublishState, action: CreateListingPublishAction): CreateListingPublishState {
  switch (action.type) {
    case 'PUBLISH_RESET':
      return { status: 'idle', errorMessage: null, uploadedById: {}, failedById: {} };
    case 'PUBLISH_START':
      return { ..._state, status: 'uploading', errorMessage: null };
    case 'PUBLISH_FAIL':
      return { ..._state, status: 'failed', errorMessage: action.message };
    case 'PUBLISH_SUCCESS':
      return { ..._state, status: 'success', errorMessage: null };
    case 'PUBLISH_MERGE_UPLOAD_RESULTS':
      return {
        ..._state,
        uploadedById: { ..._state.uploadedById, ...action.uploadedById },
        failedById: { ...action.failedById },
      };
    case 'PUBLISH_CLEAR_FAILED':
      return { ..._state, failedById: {} };
  }
}

const CreateListingPublishContext = createContext<{
  state: CreateListingPublishState;
  dispatch: React.Dispatch<CreateListingPublishAction>;
} | null>(null);

export function useCreateListingPublish(): {
  state: CreateListingPublishState;
  dispatch: React.Dispatch<CreateListingPublishAction>;
} {
  const ctx = useContext(CreateListingPublishContext);
  if (!ctx) {
    throw new Error('useCreateListingPublish must be used within CreateListingFlowProvider');
  }
  return ctx;
}

export function useOptionalCreateListingPublish(): {
  state: CreateListingPublishState;
  dispatch: React.Dispatch<CreateListingPublishAction>;
} | null {
  return useContext(CreateListingPublishContext);
}

export function CreateListingFlowProvider({
  children,
  initialWizardState,
}: {
  children: React.ReactNode;
  /** Для тестов / replay; в проде не передавать. */
  initialWizardState?: ListingWizardState;
}) {
  const [publishState, publishDispatch] = useReducer(reducer, {
    status: 'idle',
    errorMessage: null,
    uploadedById: {},
    failedById: {},
  });
  const publishValue = useMemo(() => ({ state: publishState, dispatch: publishDispatch }), [publishState]);

  return (
    <ListingWizardProvider initialState={initialWizardState}>
      <CreateListingPublishContext.Provider value={publishValue}>{children}</CreateListingPublishContext.Provider>
    </ListingWizardProvider>
  );
}

