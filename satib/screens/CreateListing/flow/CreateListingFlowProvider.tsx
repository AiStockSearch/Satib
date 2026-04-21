import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useSyncExternalStore,
} from 'react';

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
} from './createListingPublish.schema';
import { dispatchCreateListingPublish } from './createListingPublishDispatch';

export type { CreateListingPublishAction, CreateListingPublishState, UploadedMediaRef } from './createListingPublish.schema';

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
  flowMode = 'create',
  sourceAdId = null,
}: {
  children: React.ReactNode;
  flowMode?: CreateListingFlowMode;
  sourceAdId?: string | null;
}) {
  const engineRef = useRef<StateMachineEngine<
    PublishStatus,
    CreateListingPublishMachineEvent,
    CreateListingPublishMachineContext
  > | null>(null);
  if (engineRef.current == null) {
    engineRef.current = new StateMachineEngine(
      createListingPublishSchema(),
      createInitialPublishMachineContext(),
      {},
    );
  }
  const engine = engineRef.current;

  const subscribe = useCallback((onStoreChange: () => void) => engine.subscribe(onStoreChange), [engine]);
  const getMachineSnapshot = useCallback(() => engine.getSnapshot(), [engine]);

  const machineSnapshot = useSyncExternalStore(subscribe, getMachineSnapshot, getMachineSnapshot);

  const publishState = useMemo(
    () => machineSnapshotToPublishState(machineSnapshot),
    [machineSnapshot],
  );

  const dispatch = useCallback(
    (action: CreateListingPublishAction) => {
      dispatchCreateListingPublish(engine, action);
    },
    [engine],
  );

  const publishValue = useMemo(() => ({ state: publishState, dispatch }), [publishState, dispatch]);
  const flowOptions = useMemo<CreateListingFlowOptions>(
    () => ({ flowMode, sourceAdId: sourceAdId ?? null }),
    [flowMode, sourceAdId],
  );

  return (
    <CreateListingFlowOptionsContext.Provider value={flowOptions}>
      <CreateListingPublishContext.Provider value={publishValue}>{children}</CreateListingPublishContext.Provider>
    </CreateListingFlowOptionsContext.Provider>
  );
}
