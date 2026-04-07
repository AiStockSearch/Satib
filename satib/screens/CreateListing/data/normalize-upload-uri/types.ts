export type NormalizeUploadUriResult =
  | { ok: true; uri: string }
  | { ok: false; reason: 'unsupported_scheme' };
