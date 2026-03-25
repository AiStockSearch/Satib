import {
  resolvePickedMapSource,
  resolveUseYandexMap,
  shouldWarnYandexUnavailable,
} from './mapPickerEnginePolicy';

describe('mapPickerEnginePolicy', () => {
  describe('resolveUseYandexMap', () => {
    it('returns false for webview regardless of key', () => {
      expect(resolveUseYandexMap({ source: 'webview', yandexApiKeyTrimmed: '' })).toBe(false);
      expect(resolveUseYandexMap({ source: 'webview', yandexApiKeyTrimmed: 'abc' })).toBe(false);
    });

    it('returns false for yandex without key', () => {
      expect(resolveUseYandexMap({ source: 'yandex', yandexApiKeyTrimmed: '' })).toBe(false);
      expect(resolveUseYandexMap({ source: 'yandex', yandexApiKeyTrimmed: '   ' })).toBe(false);
    });

    it('returns true for yandex with non-empty key', () => {
      expect(resolveUseYandexMap({ source: 'yandex', yandexApiKeyTrimmed: 'k' })).toBe(true);
    });
  });

  describe('resolvePickedMapSource', () => {
    it('maps actual engine to picked source', () => {
      expect(resolvePickedMapSource({ useYandexMapActual: true })).toBe('yandex');
      expect(resolvePickedMapSource({ useYandexMapActual: false })).toBe('webview');
    });
  });

  describe('shouldWarnYandexUnavailable', () => {
    it('is true when yandex was requested but engine is fallback', () => {
      expect(
        shouldWarnYandexUnavailable({ requestedSource: 'yandex', useYandexMapActual: false })
      ).toBe(true);
    });

    it('is false when webview or yandex is active', () => {
      expect(
        shouldWarnYandexUnavailable({ requestedSource: 'webview', useYandexMapActual: false })
      ).toBe(false);
      expect(
        shouldWarnYandexUnavailable({ requestedSource: 'yandex', useYandexMapActual: true })
      ).toBe(false);
    });
  });
});
