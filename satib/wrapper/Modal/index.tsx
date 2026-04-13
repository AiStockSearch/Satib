import { ModalVisibleAction, ModalVisibleState, useModalVisible } from './action.modal';
import { ModalDraftWrapper } from './draft.modal';
import {
  DEFAULT_MODAL_CHROME_SHEET_RATIO,
  modalChromeCenteredOverlayMarginTop,
  modalChromeKeyboardVerticalOffset,
  modalChromeListPaddingBottomFocused,
  modalChromeSheetMaxHeight,
  normalizeModalChromeExtras,
} from './modalChrome.compute';
import { ModalScrollGetContext } from './ModalScrollGetContext';
import { ModalScrollContext } from './provider.modal';
import { ModalChromeProvider, useModalChrome, useOptionalModalChrome } from './provider.modalChrome';
import { ModalLinePressableText } from './subline.modal';
import {
  MODAL_SHEET_SCROLL_TOP_EPSILON,
  ModalSheetInnerScrollProvider,
  useModalSheetInnerScrollOffset,
  useOptionalModalSheetInnerScrollOffset,
} from './context.modalSheetInnerScroll';
import { ModalGestureClose } from './wrapper.gesture';
import { ModalWrapper } from './wrapper.modal';
import type { ModalDraftHandle, ModalGuardResult } from './draft.modal';

export {
  DEFAULT_MODAL_CHROME_SHEET_RATIO,
  MODAL_SHEET_SCROLL_TOP_EPSILON,
  ModalChromeProvider,
  ModalGestureClose,
  ModalSheetInnerScrollProvider,
  ModalDraftWrapper,
  ModalLinePressableText,
  modalChromeCenteredOverlayMarginTop,
  modalChromeKeyboardVerticalOffset,
  modalChromeListPaddingBottomFocused,
  modalChromeSheetMaxHeight,
  ModalScrollContext,
  ModalScrollGetContext,
  ModalVisibleAction,
  ModalVisibleState,
  ModalWrapper,
  normalizeModalChromeExtras,
  useModalChrome,
  useModalSheetInnerScrollOffset,
  useModalVisible,
  useOptionalModalChrome,
  useOptionalModalSheetInnerScrollOffset,
};

export type { ModalDraftHandle, ModalGuardResult };
export type {
  ModalChromeContextValue,
  ModalChromeExtras,
  ModalChromeNormalizedExtras,
  ModalChromeSnapshot,
  ModalChromeVariant,
} from './modalChrome.types';

