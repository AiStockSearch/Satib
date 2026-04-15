export function resolveVisibleBlockKinds<K extends string, F>(
  kinds: readonly K[],
  flags: F,
  isVisible: (kind: K, flags: F) => boolean
): K[] {
  return kinds.filter((kind) => isVisible(kind, flags));
}
