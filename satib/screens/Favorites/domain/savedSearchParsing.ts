export type ParsedSavedSearch = {
  sourceQuery: string;
  query: string;
  categoryPath: string;
  sortLabel: string;
  emailEnabled: boolean;
};

function readString(source: Record<string, unknown>, keys: string[], fallback = ''): string {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return fallback;
}

export type ParseSavedSearchFallbacks = {
  categoryPath: string;
  sortLabel: string;
};

export function parseSavedSearch(rawQuery: string, fallbacks: ParseSavedSearchFallbacks): ParsedSavedSearch {
  const sourceQuery = rawQuery;
  const fallback: ParsedSavedSearch = {
    sourceQuery,
    query: rawQuery,
    categoryPath: fallbacks.categoryPath,
    sortLabel: fallbacks.sortLabel,
    emailEnabled: true,
  };

  const trimmed = rawQuery.trim();
  if (!trimmed.startsWith('{')) return fallback;

  try {
    const parsed = JSON.parse(trimmed) as Record<string, unknown>;
    return {
      sourceQuery,
      query: readString(parsed, ['query', 'q', 'title'], fallback.query),
      categoryPath: readString(parsed, ['categoryPath', 'category'], fallback.categoryPath),
      sortLabel: readString(parsed, ['sortLabel', 'sortBy', 'sort'], fallback.sortLabel),
      emailEnabled: typeof parsed.emailEnabled === 'boolean' ? parsed.emailEnabled : fallback.emailEnabled,
    };
  } catch {
    return fallback;
  }
}

