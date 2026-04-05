export function normalizeQuery(query: string): string {
  return query.trim().toLocaleLowerCase();
}

export function splitByQuery(text: string, query: string): Array<{ text: string; highlight: boolean }> {
  const q = normalizeQuery(query);
  if (!q) return [{ text, highlight: false }];
  const lower = text.toLocaleLowerCase();
  const parts: Array<{ text: string; highlight: boolean }> = [];
  let i = 0;
  while (i < text.length) {
    const idx = lower.indexOf(q, i);
    if (idx === -1) {
      parts.push({ text: text.slice(i), highlight: false });
      break;
    }
    if (idx > i) parts.push({ text: text.slice(i, idx), highlight: false });
    parts.push({ text: text.slice(idx, idx + q.length), highlight: true });
    i = idx + q.length;
  }
  return parts.filter((p) => p.text.length > 0);
}
