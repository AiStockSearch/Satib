import {
  mediaUploadFailureLogKey,
  persistBlockedReasonLogKey,
  persistHttpFailureLogKey,
} from '../publishLogSanitize';

describe('publishLogSanitize', () => {
  describe('mediaUploadFailureLogKey', () => {
    it('returns known keys verbatim', () => {
      expect(mediaUploadFailureLogKey('copy_failed')).toBe('copy_failed');
      expect(mediaUploadFailureLogKey('upload_failed')).toBe('upload_failed');
    });

    it('maps fuzzy phrases to stable keys', () => {
      expect(mediaUploadFailureLogKey('ERR unsupported_mime xyz')).toBe('unsupported_mime_type');
      expect(mediaUploadFailureLogKey('unsupported_uri for file')).toBe('unsupported_uri_scheme');
    });

    it('returns unknown for empty or unsafe text', () => {
      expect(mediaUploadFailureLogKey('')).toBe('unknown');
      expect(mediaUploadFailureLogKey(' /tmp/secret/path ')).toBe('unknown');
    });
  });

  describe('persistBlockedReasonLogKey', () => {
    it('returns known reasons', () => {
      expect(persistBlockedReasonLogKey('missing_uploader')).toBe('missing_uploader');
    });

    it('returns unknown for non-snake text', () => {
      expect(persistBlockedReasonLogKey('SQL error SELECT *')).toBe('unknown');
    });
  });

  describe('persistHttpFailureLogKey', () => {
    it('classifies status codes', () => {
      expect(persistHttpFailureLogKey(null)).toBe('unknown');
      expect(persistHttpFailureLogKey(401)).toBe('http_401');
      expect(persistHttpFailureLogKey(419)).toBe('http_401');
      expect(persistHttpFailureLogKey(403)).toBe('http_403');
      expect(persistHttpFailureLogKey(502)).toBe('http_5xx');
      expect(persistHttpFailureLogKey(404)).toBe('http_4xx');
    });
  });
});
