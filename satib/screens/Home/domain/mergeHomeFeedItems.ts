import type { HomeSectionItem } from '../Home.types';

function getRowKey(item: HomeSectionItem): string {
  return item.listRowKey ?? item.id;
}

export function mergeHomeFeedItems(prev: HomeSectionItem[], nextChunk: HomeSectionItem[]): HomeSectionItem[] {
  if (nextChunk.length === 0) {
    return prev;
  }

  if (prev.length === 0) {
    return nextChunk;
  }

  const seen = new Set(prev.map(getRowKey));
  const appended = nextChunk.filter((item) => {
    const key = getRowKey(item);
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });

  if (appended.length === 0) {
    return prev;
  }

  return [...prev, ...appended];
}
