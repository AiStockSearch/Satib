/**
 * Trims nullable/optional text into a stable string.
 *
 * Example:
 * ```ts
 * const title = safeText(dto.title);
 * ```
 */
export function safeText(value: string | null | undefined): string {
  return (value ?? '').trim();
}

