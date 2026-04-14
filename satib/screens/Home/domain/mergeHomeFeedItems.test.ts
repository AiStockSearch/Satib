import type { HomeSectionItem } from '../Home.types';
import { mergeHomeFeedItems } from './mergeHomeFeedItems';

function createItem(id: string, listRowKey?: string): HomeSectionItem {
  return {
    id,
    listRowKey,
    title: `title-${id}`,
    subtitle: `subtitle-${id}`,
  };
}

describe('mergeHomeFeedItems', () => {
  it.each([
    {
      name: 'returns prev when next chunk is empty',
      prev: [createItem('1', 'home-feed-0-0-1')],
      nextChunk: [] as HomeSectionItem[],
      expectedLength: 1,
      expectSameRef: true,
    },
    {
      name: 'returns next chunk when prev is empty',
      prev: [] as HomeSectionItem[],
      nextChunk: [createItem('2', 'home-feed-1-0-2')],
      expectedLength: 1,
      expectSameRef: false,
      expectSameAsNextChunk: true,
    },
    {
      name: 'appends only new items by listRowKey',
      prev: [createItem('1', 'home-feed-0-0-1')],
      nextChunk: [createItem('1', 'home-feed-0-0-1'), createItem('2', 'home-feed-1-0-2')],
      expectedLength: 2,
      expectSameRef: false,
    },
    {
      name: 'dedupes by id when listRowKey is missing',
      prev: [createItem('1')],
      nextChunk: [createItem('1'), createItem('2')],
      expectedLength: 2,
      expectSameRef: false,
    },
    {
      name: 'returns prev reference when all next items are duplicates',
      prev: [createItem('1', 'home-feed-0-0-1')],
      nextChunk: [createItem('1', 'home-feed-0-0-1')],
      expectedLength: 1,
      expectSameRef: true,
    },
    {
      name: 'dedupes duplicates inside next chunk',
      prev: [createItem('1', 'home-feed-0-0-1')],
      nextChunk: [createItem('2', 'home-feed-1-0-2'), createItem('2', 'home-feed-1-0-2')],
      expectedLength: 2,
      expectSameRef: false,
    },
  ])('$name', ({ prev, nextChunk, expectedLength, expectSameRef, expectSameAsNextChunk }) => {
    const result = mergeHomeFeedItems(prev, nextChunk);

    expect(result).toHaveLength(expectedLength);
    if (prev.length > 0) {
      expect(result[0]).toBe(prev[0]);
    }

    if (expectSameRef) {
      expect(result).toBe(prev);
    } else {
      expect(result).not.toBe(prev);
    }

    if (expectSameAsNextChunk) {
      expect(result).toBe(nextChunk);
    }
  });
});
