import { StyleSheet } from 'react-native';
import { toast, ToastPosition, type ToastOptions } from '@backpackapp-io/react-native-toast';

import { appRestyleThemeLight } from '@/theme/restyleTheme';
import { ms, s, vs } from '@/utils/scale';

const L = appRestyleThemeLight.colors;

/**
 * Базовые опции компактного тоста снизу по центру (blank, без полоски success).
 * Можно клонировать и передавать в `showBriefHintToast` через `overrides`.
 */
export const DEFAULT_BRIEF_HINT_TOAST_OPTIONS: ToastOptions = {
  position: ToastPosition.BOTTOM,
  duration: 1800,
  animationType: 'fade',
  animationConfig: { duration: 180 },
  isSwipeable: false,
  maxWidth: 280,
  height: vs(20),
  disableShadow: false,
  styles: {
    pressable: {
      backgroundColor: L.settingsCardSurface,
      borderRadius: ms(8),
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: L.settingsRowSeparator,
    },
    view: {
      paddingVertical: vs(2),
      paddingHorizontal: s(8),
      minHeight: vs(10),
      justifyContent: 'center',
      alignItems: 'center',
    },
    text: {
      fontSize: ms(10),
      lineHeight: vs(12),
      color: L.body,
      padding: 0,
      textAlign: 'center',
      // flex: 0,
    },
  },
};

function mergeToastOptions(base: ToastOptions, overrides?: ToastOptions): ToastOptions {
  if (!overrides) return base;
  return {
    ...base,
    ...overrides,
    styles: {
      pressable: { ...base.styles?.pressable, ...overrides.styles?.pressable },
      view: { ...base.styles?.view, ...overrides.styles?.view },
      text: { ...base.styles?.text, ...overrides.styles?.text },
      indicator: overrides.styles?.indicator ?? base.styles?.indicator,
    },
  };
}

/**
 * Короткая подсказка поверх UI (backpack toast). Требует `<Toasts />` в корне (см. AppWrapper).
 *
 * @returns id тоста (для `toast.dismiss(id)`)
 */
export function showBriefHintToast(message: string, overrides?: ToastOptions): string {
  return toast(message, mergeToastOptions(DEFAULT_BRIEF_HINT_TOAST_OPTIONS, overrides));
}
