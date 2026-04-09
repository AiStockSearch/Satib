export type UploadFileTarget =
  | { type: 'avatar'; userId?: string }
  | { type: 'ad-image'; adId: string }
  | { type: 'review-image'; reviewId: string };

export type UploadFileInput = {
  /**
   * MUST be `file://` by the time it reaches transport.
   * (Convert `ph://` / `content://` to `file://` earlier via ensure ports.)
   */
  fileUri: string;
  fileName?: string;
  mimeType?: string;
  sizeBytes?: number;
  target: UploadFileTarget;
};

export type UploadFileResponseDto = {
  id: string;
  url?: string | null;
};

