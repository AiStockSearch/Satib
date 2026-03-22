export function formatActionBadgeCount(value: number): string {
  if (value > 99) {
    return '99+';
  }
  return String(value);
}

export function getPressedIconStyle(pressed: boolean) {
  return { opacity: pressed ? 0.5 : 1 };
}
