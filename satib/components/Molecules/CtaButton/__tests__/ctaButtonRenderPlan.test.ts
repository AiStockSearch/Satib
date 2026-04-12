import { createCtaButtonRenderPlan } from '../ctaButtonRenderPlan';

describe('createCtaButtonRenderPlan', () => {
  it('empty: no leading, no right, label container default', () => {
    expect(createCtaButtonRenderPlan({ loading: false, hasLeftSlot: false, hasRightSlot: false })).toEqual({
      showLeadingSlot: false,
      useLabelContainerWithSlots: false,
      showRightSlot: false,
    });
  });

  it('only loading: leading slot, label with slots, no right', () => {
    expect(createCtaButtonRenderPlan({ loading: true, hasLeftSlot: false, hasRightSlot: false })).toEqual({
      showLeadingSlot: true,
      useLabelContainerWithSlots: true,
      showRightSlot: false,
    });
  });

  it('only left slot', () => {
    expect(createCtaButtonRenderPlan({ loading: false, hasLeftSlot: true, hasRightSlot: false })).toEqual({
      showLeadingSlot: true,
      useLabelContainerWithSlots: true,
      showRightSlot: false,
    });
  });

  it('only right slot', () => {
    expect(createCtaButtonRenderPlan({ loading: false, hasLeftSlot: false, hasRightSlot: true })).toEqual({
      showLeadingSlot: false,
      useLabelContainerWithSlots: true,
      showRightSlot: true,
    });
  });

  it('loading + left', () => {
    expect(createCtaButtonRenderPlan({ loading: true, hasLeftSlot: true, hasRightSlot: false })).toEqual({
      showLeadingSlot: true,
      useLabelContainerWithSlots: true,
      showRightSlot: false,
    });
  });

  it('all three', () => {
    expect(createCtaButtonRenderPlan({ loading: true, hasLeftSlot: true, hasRightSlot: true })).toEqual({
      showLeadingSlot: true,
      useLabelContainerWithSlots: true,
      showRightSlot: true,
    });
  });
});
