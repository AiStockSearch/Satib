import { ms, s, vs } from '@/utils/scale';

import type { CtaButtonSize } from './CtaButton.types';

function assertNeverCtaButtonSize(value: never): never {
  throw new Error(`Unexpected CtaButtonSize: ${String(value)}`);
}

/**
 * Layout and typography tokens for a given `CtaButtonSize` (heights, padding, spinner).
 */
export function getCtaButtonSizeTokens(size: CtaButtonSize) {
  switch (size) {
    case 's':
      return {
        height: vs(34),
        paddingHorizontal: s(16),
        borderRadius: ms(5),
        labelVariant: 'button' as const,
        labelWeight: 'semibold' as const,
        spinnerSize: 'small' as const,
        sideSlot: s(20),
        contentGap: s(8),
      };
    case 'l':
      return {
        height: vs(48),
        paddingHorizontal: s(20),
        borderRadius: ms(12),
        labelVariant: 'button' as const,
        labelWeight: 'semibold' as const,
        spinnerSize: 'small' as const,
        sideSlot: s(20),
        contentGap: s(10),
      };
    case 'xl':
      return {
        height: vs(75),
        paddingHorizontal: s(10),
        borderRadius: ms(14),
        labelVariant: 'button' as const,
        labelWeight: 'semibold' as const,
        spinnerSize: 'small' as const,
        sideSlot: s(34),
        contentGap: s(10),
      };
    case 'm':
      return {
        height: vs(40),
        paddingHorizontal: s(20),
        borderRadius: ms(8),
        labelVariant: 'button' as const,
        labelWeight: 'semibold' as const,
        spinnerSize: 'small' as const,
        sideSlot: s(20),
        contentGap: s(10),
      };
    default:
      return assertNeverCtaButtonSize(size);
  }
}
