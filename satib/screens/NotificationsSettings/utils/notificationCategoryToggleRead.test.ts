/* eslint-disable lingui/no-unlocalized-strings */
import { notificationsSettingsStorage } from './notificationsSettingsStorage';
import { getNotificationCategoryToggleMap, getNotificationCategoryToggleValue } from './notificationCategoryToggleRead';

jest.mock('./notificationsSettingsStorage', () => ({
  notificationsSettingsStorage: {
    loadToggles: jest.fn(),
  },
}));

describe('notificationCategoryToggleRead', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns defaults when storage is empty', () => {
    (notificationsSettingsStorage.loadToggles as jest.Mock).mockReturnValue(null);
    const map = getNotificationCategoryToggleMap();
    expect(map).toEqual(expect.objectContaining({ news: false, messages: true, delivery: true }));
  });

  it('stored values override defaults', () => {
    (notificationsSettingsStorage.loadToggles as jest.Mock).mockReturnValue({ news: true });
    expect(getNotificationCategoryToggleValue('news')).toBe(true);
  });
});

