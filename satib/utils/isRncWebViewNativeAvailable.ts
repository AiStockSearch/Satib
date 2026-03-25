import { Platform, TurboModuleRegistry } from 'react-native';

/**
 * Без нативного RNCWebViewModule импорт react-native-webview падает (getEnforcing).
 * Используйте до любого require('react-native-webview').
 */
export function isRncWebViewNativeAvailable(): boolean {
  if (Platform.OS === 'web') {
    return false;
  }
  return TurboModuleRegistry.get('RNCWebViewModule') != null;
}
