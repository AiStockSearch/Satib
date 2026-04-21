import type { StateMachineEngine } from '@/xstate';

import type {
  CreateListingPublishAction,
  CreateListingPublishMachineContext,
  CreateListingPublishMachineEvent,
  PublishStatus,
} from './createListingPublish.schema';

/**
 * Maps legacy reducer actions to {@link StateMachineEngine} `send` / `mergeContext` calls.
 */
export function dispatchCreateListingPublish(
  engine: StateMachineEngine<PublishStatus, CreateListingPublishMachineEvent, CreateListingPublishMachineContext>,
  action: CreateListingPublishAction,
): void {
  switch (action.type) {
    case 'PUBLISH_MERGE_UPLOAD_RESULTS': {
      const snap = engine.getSnapshot();
      engine.mergeContext({
        uploadedById: { ...snap.context.uploadedById, ...action.uploadedById },
        failedById: { ...action.failedById },
      });
      return;
    }
    case 'PUBLISH_CLEAR_FAILED':
      engine.mergeContext({ failedById: {} });
      return;
    case 'PUBLISH_FAIL':
      engine.mergeContext({
        errorMessage: action.message,
        persistHttpStatus: action.persistHttpStatus ?? null,
        failureSource: action.failureSource,
      });
      engine.send('FAIL');
      return;
    case 'PUBLISH_RESET':
      engine.send('RESET');
      return;
    case 'PUBLISH_START':
      engine.send('START');
      return;
    case 'PUBLISH_SUCCESS':
      engine.send('SUCCESS');
      return;
  }
}
