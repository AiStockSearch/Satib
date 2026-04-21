import type { LocalMediaItemId } from '@/features/listing-wizard';
import type { MachineSnapshot, StateMachineSchema } from '@/xstate/types';

import type { ListingPublishFailureSource } from '../domain/classifyListingPublishFailureSource';

export type PublishStatus = 'idle' | 'uploading' | 'failed' | 'success';

export type UploadedMediaRef = {
  serverId: string;
  kind: 'photo' | 'video';
};

/** Context without FSM node id (`status` is `snapshot.state`). */
export type CreateListingPublishMachineContext = {
  errorMessage: string | null;
  persistHttpStatus: number | null;
  failureSource: ListingPublishFailureSource | null;
  uploadedById: Record<LocalMediaItemId, UploadedMediaRef>;
  failedById: Record<LocalMediaItemId, string>;
};

export type CreateListingPublishState = CreateListingPublishMachineContext & {
  status: PublishStatus;
};

export type CreateListingPublishMachineEvent = 'RESET' | 'START' | 'SUCCESS' | 'FAIL';

const emptyRecords = (): Pick<CreateListingPublishMachineContext, 'uploadedById' | 'failedById'> => ({
  uploadedById: {},
  failedById: {},
});

function startAssign(): Pick<
  CreateListingPublishMachineContext,
  'errorMessage' | 'persistHttpStatus' | 'failureSource' | 'uploadedById' | 'failedById'
> {
  return {
    errorMessage: null,
    persistHttpStatus: null,
    failureSource: null,
    ...emptyRecords(),
  };
}

function successAssign(): Pick<
  CreateListingPublishMachineContext,
  'errorMessage' | 'persistHttpStatus' | 'failureSource'
> {
  return {
    errorMessage: null,
    persistHttpStatus: null,
    failureSource: null,
  };
}

function resetAssign(): CreateListingPublishMachineContext {
  return {
    errorMessage: null,
    persistHttpStatus: null,
    failureSource: null,
    ...emptyRecords(),
  };
}

const publishTransitions: NonNullable<
  StateMachineSchema<PublishStatus, CreateListingPublishMachineEvent>['states'][PublishStatus]['on']
> = {
  RESET: { target: 'idle', assign: resetAssign() as Record<string, unknown> },
  START: { target: 'uploading', assign: startAssign() as Record<string, unknown> },
  SUCCESS: { target: 'success', assign: successAssign() as Record<string, unknown> },
  FAIL: { target: 'failed' },
};

/**
 * Programmatic schema (same transitions from every state — matches legacy `useReducer` behavior).
 */
export function createListingPublishSchema(): StateMachineSchema<
  PublishStatus,
  CreateListingPublishMachineEvent
> {
  return {
    id: 'createListingPublish',
    initialState: 'idle',
    states: {
      idle: { on: { ...publishTransitions } },
      uploading: { on: { ...publishTransitions } },
      failed: { on: { ...publishTransitions } },
      success: { on: { ...publishTransitions } },
    },
  };
}

export function createInitialPublishMachineContext(): CreateListingPublishMachineContext {
  return resetAssign();
}

export function machineSnapshotToPublishState(
  snap: MachineSnapshot<PublishStatus, CreateListingPublishMachineContext>,
): CreateListingPublishState {
  return {
    status: snap.state,
    ...snap.context,
  };
}

export type CreateListingPublishAction =
  | { type: 'PUBLISH_RESET' }
  | { type: 'PUBLISH_START' }
  | {
      type: 'PUBLISH_FAIL';
      message: string;
      persistHttpStatus?: number | null;
      failureSource: ListingPublishFailureSource;
    }
  | { type: 'PUBLISH_SUCCESS' }
  | {
      type: 'PUBLISH_MERGE_UPLOAD_RESULTS';
      uploadedById: Record<LocalMediaItemId, UploadedMediaRef>;
      failedById: Record<LocalMediaItemId, string>;
    }
  | { type: 'PUBLISH_CLEAR_FAILED' };
