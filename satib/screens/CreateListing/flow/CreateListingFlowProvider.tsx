import React, { createContext, useContext, useMemo, useReducer } from 'react';

import { ListingWizardProvider, type ListingWizardState, type LocalMediaItemId } from '@/features/listing-wizard';
import type { ListingPublishFailureSource } from '../domain/classifyListingPublishFailureSource';

export type CreateListingFlowMode = 'create' | 'republish' | 'edit';

export type CreateListingFlowOptions = {
  flowMode: CreateListingFlowMode;
  /** Для PATCH при republish. */
  sourceAdId: string | null;
};

const CreateListingFlowOptionsContext = createContext<CreateListingFlowOptions>({
  flowMode: 'create',
  sourceAdId: null,
});

export function useCreateListingFlowOptions(): CreateListingFlowOptions {
  return useContext(CreateListingFlowOptionsContext);
}

type PublishStatus = 'idle' | 'uploading' | 'failed' | 'success';

type UploadedMediaRef = {
  serverId: string;
  kind: 'photo' | 'video';
};

export type CreateListingPublishState = {
  status: PublishStatus;
  errorMessage: string | null;
  /** HTTP-статус последней ошибки persist (create/update), если известен. */
  persistHttpStatus: number | null;
  failureSource: ListingPublishFailureSource | null;
  uploadedById: Record<LocalMediaItemId, UploadedMediaRef>;
  failedById: Record<LocalMediaItemId, string>;
};

type CreateListingPublishAction =
  | { type: 'PUBLISH_RESET' }
  | { type: 'PUBLISH_START' }
  | { type: 'PUBLISH_FAIL'; message: string; persistHttpStatus?: number | null; failureSource: ListingPublishFailureSource }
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
      return {
        status: 'idle',
        errorMessage: null,
        persistHttpStatus: null,
        failureSource: null,
        uploadedById: {},
        failedById: {},
      };
    case 'PUBLISH_START':
      return {
        ..._state,
        status: 'uploading',
        errorMessage: null,
        persistHttpStatus: null,
        failureSource: null,
        uploadedById: {},
        failedById: {},
      };
    case 'PUBLISH_FAIL':
      return {
        ..._state,
        status: 'failed',
        errorMessage: action.message,
        persistHttpStatus: action.persistHttpStatus ?? null,
        failureSource: action.failureSource,
      };
    case 'PUBLISH_SUCCESS':
      return {
        ..._state,
        status: 'success',
        errorMessage: null,
        persistHttpStatus: null,
        failureSource: null,
      };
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
  flowMode = 'create',
  sourceAdId = null,
}: {
  children: React.ReactNode;
  /** Для тестов / replay; в проде не передавать. */
  initialWizardState?: ListingWizardState;
  flowMode?: CreateListingFlowMode;
  sourceAdId?: string | null;
}) {
  const [publishState, publishDispatch] = useReducer(reducer, {
    status: 'idle',
    errorMessage: null,
    persistHttpStatus: null,
    failureSource: null,
    uploadedById: {},
    failedById: {},
  });
  const publishValue = useMemo(() => ({ state: publishState, dispatch: publishDispatch }), [publishState]);
  const flowOptions = useMemo<CreateListingFlowOptions>(
    () => ({ flowMode, sourceAdId: sourceAdId ?? null }),
    [flowMode, sourceAdId],
  );

  return (
    <ListingWizardProvider initialState={initialWizardState}>
      <CreateListingFlowOptionsContext.Provider value={flowOptions}>
        <CreateListingPublishContext.Provider value={publishValue}>{children}</CreateListingPublishContext.Provider>
      </CreateListingFlowOptionsContext.Provider>
    </ListingWizardProvider>
  );
}

