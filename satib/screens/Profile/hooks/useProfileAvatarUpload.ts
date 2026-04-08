import { useCallback, useEffect, useRef, useState } from 'react';

import { showBriefHintToast } from '@/components/Molecules/BriefHintToast/briefHintToast';
import { ensureUploadableFileUriWithMeta } from '@/screens/CreateListing/data/ensure-uploadable-file-uri';
import type { ProfileCopy } from './useProfileCustomText';

export type ProfileAvatarUploadDeps = {
  copy: ProfileCopy;
  baseAvatarUri: string | null;
  uploadFile: (args: { fileUri: string; target: { type: 'avatar' } }) => Promise<{ url?: string | null }>;
  updateMeAvatar: (url: string) => Promise<void>;
  invalidateMe: () => Promise<void>;
};

export type UseProfileAvatarUploadResult = {
  avatarUri: string | null;
  onAvatarUriChange: (uri: string | null, meta?: { assetId?: string }) => Promise<void>;
};

export function useProfileAvatarUpload({
  copy,
  baseAvatarUri,
  uploadFile,
  updateMeAvatar,
  invalidateMe,
}: ProfileAvatarUploadDeps): UseProfileAvatarUploadResult {
  const [avatarUriOverride, setAvatarUriOverride] = useState<string | null>(null);
  const isAvatarUploadingRef = useRef(false);

  useEffect(() => {
    if (isAvatarUploadingRef.current) return;
    setAvatarUriOverride(null);
  }, [baseAvatarUri]);

  const avatarUri = avatarUriOverride ?? baseAvatarUri;

  const onAvatarUriChange = useCallback(
    async (uri: string | null, meta?: { assetId?: string }) => {
      if (!uri) return;

      setAvatarUriOverride(uri);

      if (isAvatarUploadingRef.current) return;
      isAvatarUploadingRef.current = true;

      try {
        const ensured = await ensureUploadableFileUriWithMeta(uri, meta);
        if (!ensured.ok) {
          showBriefHintToast(copy.avatarUpload.unsupportedFiles);
          return;
        }

        const dto = await uploadFile({
          fileUri: ensured.uri,
          target: { type: 'avatar' },
        });

        if (dto.url) {
          await updateMeAvatar(dto.url);
          await invalidateMe();
          setAvatarUriOverride(dto.url);
        } else {
          showBriefHintToast(copy.avatarUpload.noUrlReturned);
        }
      } catch {
        showBriefHintToast(copy.avatarUpload.uploadFailed);
      } finally {
        isAvatarUploadingRef.current = false;
      }
    },
    [copy.avatarUpload.noUrlReturned, copy.avatarUpload.unsupportedFiles, copy.avatarUpload.uploadFailed, invalidateMe, updateMeAvatar, uploadFile],
  );

  return { avatarUri, onAvatarUriChange };
}

