export function safeText(value: string | null | undefined): string {
  return (value ?? '').trim();
}

