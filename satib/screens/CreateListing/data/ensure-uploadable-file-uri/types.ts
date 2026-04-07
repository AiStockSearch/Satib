export type EnsureUploadableFileUriResult =
  | { ok: true; uri: string; didCopy: boolean }
  | { ok: false; reason: 'unsupported_scheme' | 'copy_failed' };

