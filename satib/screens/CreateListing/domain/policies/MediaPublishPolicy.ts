type MediaInput = {
  id?: string | null;
  remoteUrl?: string | null;
  uploadState?: string | null;
};

type MediaDraftInput = {
  photoIds?: string[] | null;
  mediaById?: Record<string, MediaInput> | null;
};

function isLocalMediaId(id: string): boolean {
  return id.startsWith('local-');
}

export function createMediaPublishPolicy() {
  return {
    resolvePhotoOrder(input: { draft: MediaDraftInput }) {
      const photoIds = Array.isArray(input?.draft?.photoIds) ? input.draft.photoIds : [];
      return { photoIds: [...photoIds] };
    },

    resolveUploadNeed(input: { draft: MediaDraftInput }) {
      const photoIds = Array.isArray(input?.draft?.photoIds) ? input.draft.photoIds : [];
      const mediaById = input?.draft?.mediaById ?? {};
      const shouldUploadMedia = photoIds.some((photoId) => {
        if (isLocalMediaId(photoId)) return true;
        const media = mediaById[photoId];
        return media?.uploadState === 'pending' || !media?.remoteUrl;
      });

      return { shouldUploadMedia };
    },
  };
}
