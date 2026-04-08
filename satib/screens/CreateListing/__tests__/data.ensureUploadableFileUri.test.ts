import * as FileSystem from 'expo-file-system/legacy';

import { ensureUploadableFileUri, ensureUploadableFileUriWithMeta } from '../data/ensure-uploadable-file-uri/ensureUploadableFileUri';

jest.mock('expo-file-system/legacy', () => ({
  cacheDirectory: 'file://cache/',
  copyAsync: jest.fn(async () => undefined),
}));

jest.mock('expo-media-library', () => ({
  requestPermissionsAsync: jest.fn(async () => ({ granted: true })),
  getAssetInfoAsync: jest.fn(async () => ({ localUri: 'file://exported/from-photos.jpg' })),
}));

describe('ensureUploadableFileUri', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns file:// as-is', async () => {
    const res = await ensureUploadableFileUri('file://a/b/c.jpg');
    expect(res).toEqual({ ok: true, uri: 'file://a/b/c.jpg', didCopy: false });
    expect(FileSystem.copyAsync).not.toHaveBeenCalled();
  });

  it('copies content:// uri to cacheDirectory', async () => {
    const res = await ensureUploadableFileUri('content://media/external/images/1.jpg');
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('expected ok');
    expect(res.didCopy).toBe(true);
    expect(res.uri.startsWith('file://cache/listing-wizard-upload-')).toBe(true);
    expect(FileSystem.copyAsync).toHaveBeenCalledTimes(1);
  });

  it('returns unsupported for ph://', async () => {
    const res = await ensureUploadableFileUri('ph://ABCDEF');
    expect(res).toEqual({ ok: false, reason: 'unsupported_scheme' });
  });

  it('returns copy_failed when copyAsync throws', async () => {
    (FileSystem.copyAsync as unknown as jest.Mock).mockImplementationOnce(async () => {
      throw new Error('nope');
    });
    const res = await ensureUploadableFileUri('content://media/external/video/1.mp4');
    expect(res).toEqual({ ok: false, reason: 'copy_failed' });
  });
});

describe('ensureUploadableFileUriWithMeta', () => {
  it('exports ph:// via MediaLibrary when assetId is provided', async () => {
    const res = await ensureUploadableFileUriWithMeta('ph://ABCDEF', { assetId: 'asset-1' });
    expect(res).toEqual({ ok: true, uri: 'file://exported/from-photos.jpg', didCopy: false });
  });

  it('returns copy_failed when media library permission is denied', async () => {
    const MediaLibrary = require('expo-media-library');
    MediaLibrary.requestPermissionsAsync.mockResolvedValueOnce({ granted: false });
    const res = await ensureUploadableFileUriWithMeta('ph://ABCDEF', { assetId: 'asset-1' });
    expect(res).toEqual({ ok: false, reason: 'copy_failed' });
  });
});

