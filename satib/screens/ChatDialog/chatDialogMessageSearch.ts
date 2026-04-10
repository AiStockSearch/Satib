import type { MessageDto } from '@/api/chats';

import { normalizeQuery } from './chatDialogSearchHighlight';

/**
 * Returns messages whose text contains the normalized query (trim + lower).
 * Empty / whitespace query → no matches (empty array).
 */
export function filterMessagesByLocalSearch(
  messages: readonly MessageDto[],
  query: string
): MessageDto[] {
  const q = normalizeQuery(query);
  if (!q) return [];
  return messages.filter((m) => (m.content ?? '').toLocaleLowerCase().includes(q));
}
