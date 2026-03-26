/* eslint-disable lingui/no-unlocalized-strings */
import { NOTIFICATIONS_SETTINGS_INITIAL_ITEMS } from './NotificationsSettings.constants';

describe('NotificationsSettings.constants', () => {
  it('has unique ids (ids are persisted keys)', () => {
    const ids = NOTIFICATIONS_SETTINGS_INITIAL_ITEMS.map((x) => x.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

