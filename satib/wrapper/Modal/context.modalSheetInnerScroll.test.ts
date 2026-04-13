import { MODAL_SHEET_SCROLL_TOP_EPSILON } from './context.modalSheetInnerScroll';

function isInnerScrollAtTopForDismiss(scrollY: number): boolean {
  return scrollY <= MODAL_SHEET_SCROLL_TOP_EPSILON;
}

describe('modal sheet inner scroll (dismiss gate)', () => {
  it('treats top and small positive offset as at-top', () => {
    expect(isInnerScrollAtTopForDismiss(0)).toBe(true);
    expect(isInnerScrollAtTopForDismiss(-4)).toBe(true);
    expect(isInnerScrollAtTopForDismiss(MODAL_SHEET_SCROLL_TOP_EPSILON)).toBe(true);
  });

  it('treats offset beyond epsilon as not at-top', () => {
    expect(isInnerScrollAtTopForDismiss(MODAL_SHEET_SCROLL_TOP_EPSILON + 0.1)).toBe(false);
    expect(isInnerScrollAtTopForDismiss(40)).toBe(false);
  });
});
