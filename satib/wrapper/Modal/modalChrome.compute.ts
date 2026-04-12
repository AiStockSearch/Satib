import type { EdgeInsets } from 'react-native-safe-area-context';

import type { ModalChromeExtras, ModalChromeNormalizedExtras } from './modalChrome.types';

export const DEFAULT_MODAL_CHROME_SHEET_RATIO = 0.82;

export function normalizeModalChromeExtras(extras?: ModalChromeExtras): ModalChromeNormalizedExtras {
  return {
    extraTop: extras?.extraTop ?? 0,
    extraBottom: extras?.extraBottom ?? 0,
    sheetHeightRatio: extras?.sheetHeightRatio ?? DEFAULT_MODAL_CHROME_SHEET_RATIO,
  };
}

/** Смещение для KAV в модалках (safe top + доп. верх). */
export function modalChromeKeyboardVerticalOffset(insets: EdgeInsets, extraTop = 0): number {
  return insets.top + extraTop;
}

/** Верхний отступ centered-оверлея (текущее поведение ModalWrapper). */
export function modalChromeCenteredOverlayMarginTop(insets: EdgeInsets): number {
  return insets.top * 2;
}

/** Паддинг снизу у скроллируемого контента при фокусе поля. */
export function modalChromeListPaddingBottomFocused(
  keyboardHeight: number,
  insets: EdgeInsets,
  extraBottom: number,
  gap = 0,
  withSafeAreaBottom = false,
): number {
  const safe = withSafeAreaBottom ? insets.bottom : 0;
  return keyboardHeight + gap + safe + extraBottom;
}

export function modalChromeSheetMaxHeight(
  windowHeight: number,
  ratio: number,
  reserved: number,
  minHeight: number,
  extraSubtract = 0,
): number {
  return Math.max(minHeight, windowHeight * ratio - reserved - Math.max(0, extraSubtract));
}
