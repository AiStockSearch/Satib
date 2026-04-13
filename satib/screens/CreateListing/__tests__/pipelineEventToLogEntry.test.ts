import { pipelineEventToLogEntry } from '../domain/publishEvents/pipelineEventToLogEntry';

describe('pipelineEventToLogEntry', () => {
  it('maps publish_started to message key and params', () => {
    const e = pipelineEventToLogEntry({
      type: 'publish_started',
      photosCount: 2,
      videosCount: 1,
    });
    expect(e.messageKey).toBe('listing.publishLog.publish_started');
    expect(e.messageParams).toEqual({ photosCount: 2, videosCount: 1 });
    expect(e.kind).toBe('info');
    expect(e.id).toBeTruthy();
  });

  it('maps media_item_done failure to error kind with errorKey', () => {
    const e = pipelineEventToLogEntry({
      type: 'media_item_done',
      itemId: 'x',
      mediaKind: 'photo',
      index: 0,
      ok: false,
      errorKey: 'upload_failed',
    });
    expect(e.kind).toBe('error');
    expect(e.messageKey).toBe('listing.publishLog.media_item_fail');
    expect(e.messageParams).toEqual(
      expect.objectContaining({ index: 1, mediaKind: 'photo', errorKey: 'upload_failed' }),
    );
  });
});
