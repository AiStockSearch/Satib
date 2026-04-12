import type { CtaButtonRenderPlan, CtaButtonRenderPlanInput } from './CtaButton.types';

export type { CtaButtonRenderPlan, CtaButtonRenderPlanInput } from './CtaButton.types';

/**
 * Pure layout flags for CTA button content (slots, loading). No theme / StyleSheet.
 */
export function createCtaButtonRenderPlan(input: CtaButtonRenderPlanInput): CtaButtonRenderPlan {
  const { loading, hasLeftSlot, hasRightSlot } = input;
  return {
    showLeadingSlot: loading || hasLeftSlot,
    useLabelContainerWithSlots: loading || hasLeftSlot || hasRightSlot,
    showRightSlot: hasRightSlot,
  };
}
