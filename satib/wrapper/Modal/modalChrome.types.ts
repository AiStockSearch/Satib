import type { EdgeInsets } from 'react-native-safe-area-context';

/** Политика оболочки модалки (синхронизировано с пропсами ModalWrapper). */
export type ModalChromeVariant = 'bottomSheet' | 'centered' | 'fullscreen';

/** Дополнительные отступы к safe area / KAV (настройка на месте вызова). */
export type ModalChromeExtras = {
  extraTop?: number;
  extraBottom?: number;
  /** Подсказка для карточек «доля экрана»; не применяется автоматически к layout. */
  sheetHeightRatio?: number;
};

export type ModalChromeNormalizedExtras = {
  extraTop: number;
  extraBottom: number;
  sheetHeightRatio: number;
};

/** Снимок без методов — удобен для тестов и логов. */
export type ModalChromeSnapshot = {
  variant: ModalChromeVariant;
  insets: EdgeInsets;
  keyboardHeight: number;
  keyboardOpen: boolean;
  windowHeight: number;
  extras: ModalChromeNormalizedExtras;
  /** Для `KeyboardAvoidingView.keyboardVerticalOffset` (как в ModalWrapper). */
  keyboardVerticalOffset: number;
  /** `marginTop` для centered-ветки (как `insets.top * 2`). */
  centeredOverlayMarginTop: number;
};

export type ModalChromeContextValue = ModalChromeSnapshot & {
  /**
   * Нижний паддинг контента списка при открытой клавиатуре: клавиатура + gap + extraBottom
   * и опционально safe bottom (`withSafeAreaBottom`, по умолчанию false — как в поисковых sheet-листах).
   */
  listPaddingBottomFocused: (gap?: number, opts?: { withSafeAreaBottom?: boolean }) => number;
  /**
   * Высота внутренней области «шита»: окно × ratio − reserved − extraSubtract.
   * Пример: `extraSubtract: focused ? chrome.keyboardHeight : 0`.
   */
  sheetMaxHeight: (ratio: number, reserved: number, minHeight: number, opts?: { extraSubtract?: number }) => number;
};
