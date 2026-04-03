import type { NotificationFeedResponseDto } from '@/api/notification/notification.types';

import { collectNotificationIdsFromFeedPages, filterStagingItemsAgainstLoadedFeed } from './pushStagingReconcile';
import type { PushStagingItem } from './pushNotificationStaging';

const item = (id: string): PushStagingItem => ({
  id,
  receivedAt: '2026-01-01T00:00:00.000Z',
  logicalType: 'notification',
});

describe('pushStagingReconcile', () => {
  it('collectNotificationIdsFromFeedPages merges all pages', () => {
    const pages: NotificationFeedResponseDto[] = [
      { items: [{ id: 'a', createdAt: '', readAt: null, dismissedAt: null, ui: { title: '', message: '' } }], nextCursor: null },
      { items: [{ id: 'b', createdAt: '', readAt: null, dismissedAt: null, ui: { title: '', message: '' } }], nextCursor: null },
    ];
    const set = collectNotificationIdsFromFeedPages(pages);
    expect(set.has('a')).toBe(true);
    expect(set.has('b')).toBe(true);
  });

  it('filterStagingItemsAgainstLoadedFeed keeps all while hasNextPage', () => {
    const items = [item('x'), item('y')];
    const feedIds = new Set<string>(['x']);
    expect(filterStagingItemsAgainstLoadedFeed(items, feedIds, true)).toEqual(items);
  });

  it('filterStagingItemsAgainstLoadedFeed drops unknown ids when no next page', () => {
    const items = [item('x'), item('gone')];
    const feedIds = new Set<string>(['x']);
    expect(filterStagingItemsAgainstLoadedFeed(items, feedIds, false)).toEqual([item('x')]);
  });
});
