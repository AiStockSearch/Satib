import type { AxiosInstance } from 'axios';

import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';
import { parseApiError } from '@/api/http/httpError';
import { ConsoleLogger, redactFields } from '@/core/logger';

import { getFilesUploadPath } from './filesEndpoints';
import type { UploadFileInput, UploadFileResponseDto, UploadFileTarget } from './files.types';

type FilesApiDeps = {
  baseUrl?: string | null;
  uploadPath?: string;
};

type FilesUploadMultipartFieldNames = {
  file: string;
  type: string;
  adId: string;
  reviewId: string;
  userId: string;
};

const DEFAULT_FIELD_NAMES: FilesUploadMultipartFieldNames = {
  file: 'file',
  type: 'type',
  adId: 'adId',
  reviewId: 'reviewId',
  userId: 'userId',
};

function pickType(target: UploadFileTarget): 'avatar' | 'ad-image' | 'review-image' {
  return target.type;
}

function inferFileName(input: UploadFileInput): string {
  if (typeof input.fileName === 'string' && input.fileName.trim().length > 0) return input.fileName.trim();

  const uri = input.fileUri;
  const last = uri.split('/').filter(Boolean).pop();
  if (last && last.length > 0) return last;

  // Safe fallback for RN FormData file part.
  const ext =
    typeof input.mimeType === 'string' && /image\//i.test(input.mimeType)
      ? input.mimeType.split('/')[1]?.toLowerCase()
      : undefined;
  return `upload-${Date.now()}${ext ? `.${ext}` : ''}`;
}

function inferMimeType(input: UploadFileInput): string {
  const mt = typeof input.mimeType === 'string' ? input.mimeType.trim() : '';
  if (mt) return mt;

  const base = inferFileName(input).split('?')[0] ?? '';
  const dot = base.lastIndexOf('.');
  const ext = dot > 0 ? base.slice(dot + 1).toLowerCase() : '';

  switch (ext) {
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg';
    case 'png':
      return 'image/png';
    case 'webp':
      return 'image/webp';
    case 'heic':
      return 'image/heic';
    case 'heif':
      return 'image/heif';
    default:
      return 'application/octet-stream';
  }
}

function toFormData(params: {
  input: UploadFileInput;
  fieldNames?: Partial<FilesUploadMultipartFieldNames>;
}): FormData {
  const { input } = params;
  const fields: FilesUploadMultipartFieldNames = { ...DEFAULT_FIELD_NAMES, ...(params.fieldNames ?? {}) };

  if (typeof FormData === 'undefined') {
    throw new Error('FormData is not available in this runtime');
  }

  const fd = new FormData();

  // Required: type discriminator.
  fd.append(fields.type, pickType(input.target));

  // Optional identifiers (depending on target).
  if (input.target.type === 'ad-image') fd.append(fields.adId, input.target.adId);
  if (input.target.type === 'review-image') fd.append(fields.reviewId, input.target.reviewId);
  if (input.target.type === 'avatar' && typeof input.target.userId === 'string' && input.target.userId.trim().length > 0) {
    fd.append(fields.userId, input.target.userId.trim());
  }

  // File part.
  const name = inferFileName(input);
  const type = inferMimeType(input);

  // React Native FormData expects `{ uri, name, type }`.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  fd.append(fields.file, { uri: input.fileUri, name, type } as any);

  return fd;
}

function normalizeUploadResponse(input: unknown, targetType: UploadFileTarget['type']): UploadFileResponseDto {
  if (!input || typeof input !== 'object') throw new Error('Invalid upload response');

  const unwrapOnce = (x: any): any => {
    if (!x || typeof x !== 'object') return x;
    // Common API envelopes.
    for (const k of ['data', 'result', 'payload', 'file', 'uploadedFile']) {
      const v = x[k];
      if (v && typeof v === 'object') return v;
    }
    return x;
  };

  const x0: any = input as any;
  const x1 = unwrapOnce(x0);
  const x2 = unwrapOnce(x1);

  const pickId = (x: any): string | null => {
    if (!x || typeof x !== 'object') return null;
    if (typeof x.id === 'string' && x.id.length > 0) return x.id;
    if (typeof x.fileId === 'string' && x.fileId.length > 0) return x.fileId;
    if (typeof x.file_id === 'string' && x.file_id.length > 0) return x.file_id;
    return null;
  };

  const pickUrl = (x: any): string | null => {
    if (!x || typeof x !== 'object') return null;
    const v =
      typeof x.url === 'string'
        ? x.url
        : typeof x.fileUrl === 'string'
          ? x.fileUrl
          : typeof x.file_url === 'string'
            ? x.file_url
            : null;
    return v && v.length > 0 ? v : null;
  };

  const id = pickId(x2) ?? pickId(x1) ?? pickId(x0);
  const url = pickUrl(x2) ?? pickUrl(x1) ?? pickUrl(x0);

  // Some backends return only `url` without file id. We still need a stable
  // string to satisfy the unified interface; treat `url` as an id surrogate.
  if (
    !id &&
    (targetType === 'avatar' || targetType === 'ad-image' || targetType === 'review-image') &&
    typeof url === 'string' &&
    url.length > 0
  ) {
    return { id: url, url };
  }

  if (!id) {
    const keys = Object.keys(x0 ?? {}).slice(0, 20);
    throw new Error(`Upload response missing id (target=${targetType}; keys=${keys.join(',')})`);
  }

  return { id, url };
}

export function createFilesApi(deps: FilesApiDeps = {}) {
  const http = createAuthenticatedAxiosClient({ baseUrl: deps.baseUrl });
  const logger = new ConsoleLogger({ debugEnabled: false, prefix: '[filesApi]' });
  const shouldLog = process.env.NODE_ENV !== 'test';

  function safeObjectKeys(x: unknown): string[] | null {
    if (!x || typeof x !== 'object') return null;
    try {
      return Object.keys(x as Record<string, unknown>).slice(0, 20);
    } catch {
      return null;
    }
  }

  async function uploadFile(
    input: UploadFileInput,
    opts?: {
      fieldNames?: Partial<FilesUploadMultipartFieldNames>;
      /**
       * Allows overriding the upload path for staging / contract transitions
       * without touching call sites.
       */
      uploadPath?: string;
      /**
       * In rare cases backend expects `userId` in avatar payload; normally it should be derived from auth.
       */
      includeUserIdForAvatar?: boolean;
    },
  ): Promise<UploadFileResponseDto> {
    const uploadPath = opts?.uploadPath ?? deps.uploadPath ?? getFilesUploadPath();

    if (shouldLog) {
      logger.info(
        'files.upload.request',
        redactFields({
          path: uploadPath,
          type: input?.target?.type ?? null,
          hasAdId: input?.target?.type === 'ad-image',
          hasReviewId: input?.target?.type === 'review-image',
          hasUserId: input?.target?.type === 'avatar' && typeof (input.target as any)?.userId === 'string',
          hasMime: Boolean(input?.mimeType),
            mimeType: typeof input?.mimeType === 'string' ? input.mimeType : null,
            fileExt: inferFileName(input).split('?')[0]?.split('.').pop()?.toLowerCase() ?? null,
          sizeBytes: typeof input?.sizeBytes === 'number' ? input.sizeBytes : null,
        }),
      );
    }

    const normalizedInput: UploadFileInput =
      input.target.type === 'avatar' && !opts?.includeUserIdForAvatar
        ? { ...input, target: { type: 'avatar' } }
        : input;

    const data = toFormData({ input: normalizedInput, fieldNames: opts?.fieldNames });

    try {
      const resp = await (http as AxiosInstance).post(uploadPath, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const dto = normalizeUploadResponse(resp.data, input.target.type);
      if (shouldLog) {
        logger.info(
          'files.upload.response',
          redactFields({
            status: resp.status,
            responseKeys: safeObjectKeys(resp.data),
            hasId: Boolean(dto.id),
            hasUrl: Boolean(dto.url),
          }),
        );
      }
      return dto;
    } catch (e) {
      const parsed = parseApiError(e, 'Upload failed');
      if (shouldLog) {
        logger.warn(
          'files.upload.error',
          redactFields({
            status: parsed.status,
            message: parsed.message,
            type: input?.target?.type ?? null,
          }),
        );
      }
      throw new Error(parsed.message);
    }
  }

  return {
    uploadFile,
  };
}

export const filesApi = createFilesApi();

export type FilesApi = ReturnType<typeof createFilesApi>;

