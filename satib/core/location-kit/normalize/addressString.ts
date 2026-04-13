export function normalizeWhitespaceAddress(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}
