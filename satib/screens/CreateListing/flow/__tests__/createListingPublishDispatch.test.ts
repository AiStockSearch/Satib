import { StateMachineEngine } from '@/xstate';

import {
  createInitialPublishMachineContext,
  createListingPublishSchema,
  machineSnapshotToPublishState,
  type CreateListingPublishAction,
  type CreateListingPublishMachineContext,
  type CreateListingPublishMachineEvent,
  type CreateListingPublishState,
  type PublishStatus,
} from '../createListingPublish.schema';
import { dispatchCreateListingPublish } from '../createListingPublishDispatch';

/** Legacy reducer (previous `useReducer` implementation) — kept for parity tests. */
function legacyReducer(
  state: CreateListingPublishState,
  action: CreateListingPublishAction,
): CreateListingPublishState {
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
        ...state,
        status: 'uploading',
        errorMessage: null,
        persistHttpStatus: null,
        failureSource: null,
        uploadedById: {},
        failedById: {},
      };
    case 'PUBLISH_FAIL':
      return {
        ...state,
        status: 'failed',
        errorMessage: action.message,
        persistHttpStatus: action.persistHttpStatus ?? null,
        failureSource: action.failureSource,
      };
    case 'PUBLISH_SUCCESS':
      return {
        ...state,
        status: 'success',
        errorMessage: null,
        persistHttpStatus: null,
        failureSource: null,
      };
    case 'PUBLISH_MERGE_UPLOAD_RESULTS':
      return {
        ...state,
        uploadedById: { ...state.uploadedById, ...action.uploadedById },
        failedById: { ...action.failedById },
      };
    case 'PUBLISH_CLEAR_FAILED':
      return { ...state, failedById: {} };
  }
}

function applyEngine(
  engine: StateMachineEngine<PublishStatus, CreateListingPublishMachineEvent, CreateListingPublishMachineContext>,
  action: CreateListingPublishAction,
): CreateListingPublishState {
  dispatchCreateListingPublish(engine, action);
  return machineSnapshotToPublishState(engine.getSnapshot());
}

describe('createListingPublishDispatch parity with legacy reducer', () => {
  const initial: CreateListingPublishState = {
    status: 'idle',
    errorMessage: null,
    persistHttpStatus: null,
    failureSource: null,
    uploadedById: {},
    failedById: {},
  };

  const actions: CreateListingPublishAction[] = [
    { type: 'PUBLISH_START' },
    {
      type: 'PUBLISH_MERGE_UPLOAD_RESULTS',
      uploadedById: { m1: { serverId: 's1', kind: 'photo' } },
      failedById: { m2: 'err' },
    },
    { type: 'PUBLISH_CLEAR_FAILED' },
    {
      type: 'PUBLISH_FAIL',
      message: 'x',
      persistHttpStatus: 500,
      failureSource: 'server',
    },
    { type: 'PUBLISH_RESET' },
    { type: 'PUBLISH_START' },
    { type: 'PUBLISH_SUCCESS' },
  ];

  it('matches legacyReducer for a sequence of actions', () => {
    let legacy = initial;
    const engine = new StateMachineEngine(createListingPublishSchema(), createInitialPublishMachineContext(), {});

    for (const a of actions) {
      legacy = legacyReducer(legacy, a);
      const next = applyEngine(engine, a);
      expect(next).toEqual(legacy);
    }
  });
});
