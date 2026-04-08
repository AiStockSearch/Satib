import { normalizeUploadUri } from '../data/normalize-upload-uri/normalizeUploadUri';

describe('normalizeUploadUri', () => {
  it('accepts file:// and other non-ph non-content URIs', () => {
    expect(normalizeUploadUri('file:///a/b.jpg')).toEqual({ ok: true, uri: 'file:///a/b.jpg' });
  });

  it('rejects empty and ph:// / content://', () => {
    expect(normalizeUploadUri('')).toEqual({ ok: false, reason: 'unsupported_scheme' });
    expect(normalizeUploadUri('ph://ABC')).toEqual({ ok: false, reason: 'unsupported_scheme' });
    expect(normalizeUploadUri('content://x/y')).toEqual({ ok: false, reason: 'unsupported_scheme' });
  });
});
