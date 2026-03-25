import { StyleSheet } from 'react-native';
import { toast, ToastPosition, type ToastOptions } from '@backpackapp-io/react-native-toast';

import { ms, s, vs } from '@/utils/scale';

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
  height: 40,
  disableShadow: false,
  styles: {
    pressable: {
      backgroundColor: 'white',
      borderRadius: ms(8),
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: 'hsla(0, 0%, 0%, 0.08)',
    },
    view: {
      paddingVertical: vs(2),
      paddingHorizontal: s(8),
      minHeight: vs(20),
    },
    text: {
      fontSize: ms(10),
      lineHeight: vs(12),
      color: 'rgb(26,26,26)',
      padding: 0,
      textAlign: 'center',
      flex: 0,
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
