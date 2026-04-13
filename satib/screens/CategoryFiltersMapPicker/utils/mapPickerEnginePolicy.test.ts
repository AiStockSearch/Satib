import {
  resolvePickedMapSource,
  resolveUseNativeMap,
  shouldShowFallbackMapHint,
} from './mapPickerEnginePolicy';

describe('mapPickerEnginePolicy', () => {
  describe('resolveUseNativeMap', () => {
    it('always returns false', () => {
      expect(resolveUseNativeMap({ source: 'webview' })).toBe(false);
    });
  });

  describe('resolvePickedMapSource', () => {
    it('always returns webview', () => {
      expect(resolvePickedMapSource({ useNativeMapActual: true })).toBe('webview');
      expect(resolvePickedMapSource({ useNativeMapActual: false })).toBe('webview');
    });
  });

  describe('shouldShowFallbackMapHint', () => {
    it('is true only when fallback mode is active', () => {
      expect(shouldShowFallbackMapHint({ requestedSource: 'webview', useNativeMapActual: false })).toBe(true);
      expect(shouldShowFallbackMapHint({ requestedSource: 'webview', useNativeMapActual: true })).toBe(false);
    });
  });
});
