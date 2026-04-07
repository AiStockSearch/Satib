import { createLocalMediaItem, makeLocalMediaItemId } from './localMediaItem';

describe('localMediaItem', () => {
  describe('makeLocalMediaItemId', () => {
    it('prefixes id with kind', () => {
      expect(makeLocalMediaItemId({ kind: 'photo', localUri: 'file://a.jpg' })).toBe('photo:file://a.jpg');
      expect(makeLocalMediaItemId({ kind: 'video', localUri: 'file://b.mp4' })).toBe('video:file://b.mp4');
    });

    it('prefers assetId over localUri when assetId is provided', () => {
      expect(makeLocalMediaItemId({ kind: 'photo', localUri: 'file://a.jpg', assetId: 'asset-1' })).toBe(
        'photo:asset-1',
      );
    });
  });

  describe('createLocalMediaItem', () => {
    it('creates LocalMediaItem with id derived from meta assetId when present', () => {
      expect(
        createLocalMediaItem({
          kind: 'photo',
          localUri: 'file://p1.jpg',
          meta: { kind: 'photo', uri: 'file://p1.jpg', assetId: 'asset-photo-1' },
        }),
      ).toEqual({
        id: 'photo:asset-photo-1',
        kind: 'photo',
        localUri: 'file://p1.jpg',
        meta: { kind: 'photo', uri: 'file://p1.jpg', assetId: 'asset-photo-1' },
      });
    });
  });
});

