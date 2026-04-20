function prettifyKey(rawKey: string): string {
  const normalized = rawKey
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .trim();
  if (!normalized) return rawKey;

  return normalized
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function formatSummaryValue(value: unknown): string | null {
  if (value == null) return null;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
  }
  if (typeof value === 'number') {
    return Number.isFinite(value) ? String(value) : null;
  }
  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No';
  }
  if (Array.isArray(value)) {
    const normalized = value
      .map((item) => (typeof item === 'string' ? item.trim() : String(item)))
      .filter((item) => item.length > 0);
    return normalized.length > 0 ? normalized.join(', ') : null;
  }
  return null;
}

export function mapDynamicAttributesToSummary(
  dynamicAttributes: Record<string, unknown> | undefined,
): string[] {
  if (!dynamicAttributes) return [];

  return Object.entries(dynamicAttributes).flatMap(([key, value]) => {
    const formattedValue = formatSummaryValue(value);
    if (!formattedValue) return [];
    return [`${prettifyKey(key)}: ${formattedValue}`];
  });
}
