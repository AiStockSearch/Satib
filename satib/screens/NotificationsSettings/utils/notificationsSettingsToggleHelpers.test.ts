/* eslint-disable lingui/no-unlocalized-strings */
import type { NotificationToggleItemModel } from '@/screens/Notifications/components/NotificationToggleItem/NotificationToggleItem';

import { buildMapFromItems, mergeInitialItemsWithStoredMap } from './notificationsSettingsToggleHelpers';

describe('notificationsSettingsToggleHelpers', () => {
  const initialItems: NotificationToggleItemModel[] = [
    { id: 'a', title: 'A', subtitle: 'AA', enabled: false },
    { id: 'b', title: 'B', subtitle: 'BB', enabled: true },
  ];

  it('buildMapFromItems builds Record<id, enabled>', () => {
    expect(buildMapFromItems(initialItems)).toEqual({ a: false, b: true });
  });

  it('mergeInitialItemsWithStoredMap returns initial items when stored map is null', () => {
    expect(mergeInitialItemsWithStoredMap(initialItems, null)).toEqual(initialItems);
  });

  it('mergeInitialItemsWithStoredMap overrides enabled for known ids and ignores unknown ids', () => {
    const merged = mergeInitialItemsWithStoredMap(initialItems, { a: true, x: true });
    expect(merged).toEqual([
      { id: 'a', title: 'A', subtitle: 'AA', enabled: true },
      { id: 'b', title: 'B', subtitle: 'BB', enabled: true },
    ]);
  });
});

