import React from 'react';
import { Dimensions, Keyboard } from 'react-native';

import type { EdgeInsets } from 'react-native-safe-area-context';

import {
  modalChromeCenteredOverlayMarginTop,
  modalChromeKeyboardVerticalOffset,
  modalChromeListPaddingBottomFocused,
  modalChromeSheetMaxHeight,
  normalizeModalChromeExtras,
} from './modalChrome.compute';
import type { ModalChromeContextValue, ModalChromeExtras, ModalChromeVariant } from './modalChrome.types';

const ModalChromeContext = React.createContext<ModalChromeContextValue | null>(null);

export type ModalChromeProviderProps = {
  variant: ModalChromeVariant;
  insets: EdgeInsets;
  extras?: ModalChromeExtras;
  children: React.ReactNode;
};

export function ModalChromeProvider({ variant, insets, extras: extrasProp, children }: ModalChromeProviderProps) {
  const extras = React.useMemo(
    () => normalizeModalChromeExtras(extrasProp),
    [extrasProp?.extraBottom, extrasProp?.extraTop, extrasProp?.sheetHeightRatio],
  );
  const [keyboardHeight, setKeyboardHeight] = React.useState(0);
  const [windowHeight, setWindowHeight] = React.useState(() => Dimensions.get('window').height);

  React.useEffect(() => {
    const subDim = Dimensions.addEventListener('change', ({ window }) => {
      setWindowHeight(window.height);
    });
    return () => subDim.remove();
  }, []);

  React.useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', (event) => {
      setKeyboardHeight(event.endCoordinates.height);
    });
    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
    });
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const value = React.useMemo<ModalChromeContextValue>(() => {
    const keyboardOpen = keyboardHeight > 0;
    const keyboardVerticalOffset = modalChromeKeyboardVerticalOffset(insets, extras.extraTop);
    const centeredOverlayMarginTop = modalChromeCenteredOverlayMarginTop(insets);

    return {
      variant,
      insets,
      keyboardHeight,
      keyboardOpen,
      windowHeight,
      extras,
      keyboardVerticalOffset,
      centeredOverlayMarginTop,
      listPaddingBottomFocused: (gap = 0, opts) =>
        modalChromeListPaddingBottomFocused(
          keyboardHeight,
          insets,
          extras.extraBottom,
          gap,
          opts?.withSafeAreaBottom === true,
        ),
      sheetMaxHeight: (ratio, reserved, minHeight, opts) =>
        modalChromeSheetMaxHeight(windowHeight, ratio, reserved, minHeight, opts?.extraSubtract ?? 0),
    };
  }, [extras, insets, keyboardHeight, variant, windowHeight]);

  return <ModalChromeContext.Provider value={value}>{children}</ModalChromeContext.Provider>;
}

export function useModalChrome(): ModalChromeContextValue {
  const ctx = React.useContext(ModalChromeContext);
  if (!ctx) {
    throw new Error('useModalChrome must be used inside ModalWrapper (ModalChromeProvider).');
  }
  return ctx;
}

/** Для тестов / Storybook, если провайдер поднят вручную. */
export function useOptionalModalChrome(): ModalChromeContextValue | null {
  return React.useContext(ModalChromeContext);
}
