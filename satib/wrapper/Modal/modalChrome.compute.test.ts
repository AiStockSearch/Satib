import {
  DEFAULT_MODAL_CHROME_SHEET_RATIO,
  modalChromeCenteredOverlayMarginTop,
  modalChromeKeyboardVerticalOffset,
  modalChromeListPaddingBottomFocused,
  modalChromeSheetMaxHeight,
  normalizeModalChromeExtras,
} from './modalChrome.compute';

const insets = { top: 47, bottom: 34, left: 0, right: 0 };

describe('modalChrome.compute', () => {
  it('normalizeModalChromeExtras fills defaults', () => {
    expect(normalizeModalChromeExtras(undefined)).toEqual({
      extraTop: 0,
      extraBottom: 0,
      sheetHeightRatio: DEFAULT_MODAL_CHROME_SHEET_RATIO,
    });
    expect(normalizeModalChromeExtras({ extraTop: 8 })).toMatchObject({
      extraTop: 8,
      extraBottom: 0,
      sheetHeightRatio: DEFAULT_MODAL_CHROME_SHEET_RATIO,
    });
  });

  it('modalChromeKeyboardVerticalOffset', () => {
    expect(modalChromeKeyboardVerticalOffset(insets)).toBe(47);
    expect(modalChromeKeyboardVerticalOffset(insets, 5)).toBe(52);
  });

  it('modalChromeCenteredOverlayMarginTop', () => {
    expect(modalChromeCenteredOverlayMarginTop(insets)).toBe(94);
  });

  it('modalChromeListPaddingBottomFocused respects safe flag', () => {
    expect(modalChromeListPaddingBottomFocused(280, insets, 0, 16, false)).toBe(296);
    expect(modalChromeListPaddingBottomFocused(280, insets, 2, 16, true)).toBe(332);
  });

  it('modalChromeSheetMaxHeight', () => {
    expect(modalChromeSheetMaxHeight(800, 0.82, 190, 140, 0)).toBe(Math.max(140, 800 * 0.82 - 190));
    expect(modalChromeSheetMaxHeight(800, 0.82, 190, 140, 200)).toBe(Math.max(140, 800 * 0.82 - 190 - 200));
  });
});
