import type { CtaButtonAccessibilityInput } from './CtaButton.types';

export type { CtaButtonAccessibilityInput } from './CtaButton.types';

/**
 * Subset of Pressable props for a single accessible button node (label on Pressable; children not focusable).
 */
export function createCtaButtonAccessibilityProps(input: CtaButtonAccessibilityInput) {
  const { label, accessibilityLabel, accessibilityHint, disabled, loading } = input;
  const isDisabled = disabled || loading;
  return {
    accessibilityRole: 'button' as const,
    accessibilityLabel: accessibilityLabel ?? label,
    accessibilityHint,
    accessibilityState: { disabled: isDisabled, busy: loading },
    disabled: isDisabled,
  };
}
