import { createCtaButtonAccessibilityProps } from '../ctaButtonAccessibility';

describe('createCtaButtonAccessibilityProps', () => {
  it('uses label when accessibilityLabel omitted', () => {
    const p = createCtaButtonAccessibilityProps({
      label: 'Submit',
      disabled: false,
      loading: false,
    });
    expect(p.accessibilityLabel).toBe('Submit');
    expect(p.accessibilityRole).toBe('button');
    expect(p.accessibilityState).toEqual({ disabled: false, busy: false });
    expect(p.disabled).toBe(false);
  });

  it('prefers accessibilityLabel over label', () => {
    const p = createCtaButtonAccessibilityProps({
      label: 'OK',
      accessibilityLabel: 'Confirm purchase',
      disabled: false,
      loading: false,
    });
    expect(p.accessibilityLabel).toBe('Confirm purchase');
  });

  it('disabled and loading: Pressable disabled and a11y state', () => {
    const p = createCtaButtonAccessibilityProps({
      label: 'Go',
      disabled: true,
      loading: false,
    });
    expect(p.disabled).toBe(true);
    expect(p.accessibilityState).toEqual({ disabled: true, busy: false });
  });

  it('loading sets busy and disables interaction', () => {
    const p = createCtaButtonAccessibilityProps({
      label: 'Save',
      disabled: false,
      loading: true,
    });
    expect(p.disabled).toBe(true);
    expect(p.accessibilityState).toEqual({ disabled: true, busy: true });
  });

  it('passes accessibilityHint through', () => {
    const p = createCtaButtonAccessibilityProps({
      label: 'X',
      accessibilityHint: 'Double tap to activate',
      disabled: false,
      loading: false,
    });
    expect(p.accessibilityHint).toBe('Double tap to activate');
  });
});
