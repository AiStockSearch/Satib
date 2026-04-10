export type ChatSearchMatchItem = {
  id: string;
  text: string;
  timeText: string;
};

export type ChatSearchModalItem = {
  id: string;
  label: string;
  subtitle?: string;
  disabled?: boolean;
};

export type BuildChatSearchModalItemsInput = {
  query: string;
  matches: ChatSearchMatchItem[];
  clearRowId: string;
  noMatchRowId: string;
  clearLabel: string;
  noMatchesLabel: string;
  maxPreviewLen: number;
};

function trimWithEllipsis(text: string, maxPreviewLen: number): string {
  if (text.length <= maxPreviewLen) return text;
  return `${text.slice(0, maxPreviewLen - 1)}…`;
}

export function buildChatSearchModalItems(input: BuildChatSearchModalItemsInput): ChatSearchModalItem[] {
  const q = input.query.trim();
  if (!q) return [];

  const rows = input.matches.map((m) => ({
    id: m.id,
    label: trimWithEllipsis(m.text, input.maxPreviewLen),
    subtitle: m.timeText,
  }));

  const clearRow: ChatSearchModalItem = {
    id: input.clearRowId,
    label: input.clearLabel,
  };

  if (rows.length === 0) {
    return [
      {
        id: input.noMatchRowId,
        label: input.noMatchesLabel,
        disabled: true,
      },
      clearRow,
    ];
  }

  return [...rows, clearRow];
}

