import * as FileSystem from 'expo-file-system/legacy';

import { buildUploadPlan } from '../build-upload-plan';
import { ensureUploadableFileUriWithMeta } from '../../data/ensure-uploadable-file-uri';
import { uploadMediaBatch } from '../../data/upload-media-batch';

export type UploadedListingMediaRef = {
  serverId: string;
  kind: 'photo' | 'video';
};

export type ListingAdMediaPorts = {
  ensureUploadableFileUriWithMeta: typeof ensureUploadableFileUriWithMeta;
  uploadMediaBatch: typeof uploadMediaBatch;
  buildUploadPlan: typeof buildUploadPlan;
  cleanupTempFiles: (fileUris: string[]) => Promise<void>;
};

async function cleanupTempFilesDefault(fileUris: string[]) {
  await Promise.all(
    fileUris.map(async (uri) => {
      if (!uri.startsWith('file://')) return;
      try {
        await FileSystem.deleteAsync(uri, { idempotent: true });
      } catch {
        // best-effort cleanup
      }
    }),
  );
}

export const defaultListingAdMediaPorts: ListingAdMediaPorts = {
  ensureUploadableFileUriWithMeta,
  uploadMediaBatch,
  buildUploadPlan,
  cleanupTempFiles: cleanupTempFilesDefault,
};
