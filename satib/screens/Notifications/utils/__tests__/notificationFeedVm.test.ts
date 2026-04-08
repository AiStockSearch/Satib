import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { buildNotificationSections, computeNotificationTimeParts, mapLevelToPalette } from '../notificationFeedVm';

const colors = appRestyleThemeLight.colors;

describe('notificationFeedVm', () => {
  it('computes relative minutes/hours and falls back to date', () => {
    const now = new Date('2026-03-25T10:00:00.000Z');
    expect(computeNotificationTimeParts('2026-03-25T09:59:00.000Z', now)).toEqual({ kind: 'minutesAgo', minutes: 1 });
    expect(computeNotificationTimeParts('2026-03-25T08:00:00.000Z', now)).toEqual({ kind: 'hoursAgo', hours: 2 });
    expect(computeNotificationTimeParts('2026-03-20T08:00:00.000Z', now)).toEqual({ kind: 'date', value: '20.03.26' });
  });

  it('maps level to palette', () => {
    expect(mapLevelToPalette('SUCCESS' as any, colors).iconColor).toBe(colors.notificationFeedSuccessIcon);
    expect(mapLevelToPalette('WARNING' as any, colors).iconColor).toBe(colors.notificationFeedWarningIcon);
    expect(mapLevelToPalette('CRITICAL' as any, colors).iconColor).toBe(colors.notificationFeedHeartIcon);
    expect(mapLevelToPalette(undefined as any, colors).iconColor).toBe(colors.notificationFeedInfoIcon);
  });

  it('builds today/yesterday/earlier sections and unread flag', () => {
    const now = new Date('2026-03-25T10:00:00.000Z');
    const sections = buildNotificationSections({
      now,
      colors,
      labels: { today: 'Сегодня', yesterday: 'Вчера', earlier: 'Ранее' },
      formatTime: () => 't',
      fallbackTitle: 'Уведомление',
      items: [
        { id: 'a', createdAt: '2026-03-25T09:00:00.000Z', readAt: null, dismissedAt: null, ui: { title: 'T1', message: 'M1', level: 'INFO' } },
        { id: 'b', createdAt: '2026-03-24T09:00:00.000Z', readAt: '2026-03-24T09:01:00.000Z', dismissedAt: null, ui: { title: 'T2', message: 'M2', level: 'SUCCESS' } },
        { id: 'c', createdAt: '2026-03-01T09:00:00.000Z', readAt: null, dismissedAt: null, ui: { title: 'T3', message: 'M3', level: 'WARNING' } },
      ] as any,
    });

    expect(sections).toHaveLength(3);
    expect(sections[0].id).toBe('today');
    expect(sections[0].data[0].unread).toBe(true);
    expect(sections[1].id).toBe('yesterday');
    expect(sections[1].data[0].unread).toBe(false);
    expect(sections[2].id).toBe('earlier');
  });

  it('omits dismissed notifications from sections', () => {
    const now = new Date('2026-03-25T10:00:00.000Z');
    const sections = buildNotificationSections({
      now,
      colors,
      labels: { today: 'Сегодня', yesterday: 'Вчера', earlier: 'Ранее' },
      formatTime: () => 't',
      fallbackTitle: 'Уведомление',
      items: [
        { id: 'a', createdAt: '2026-03-25T09:00:00.000Z', readAt: null, dismissedAt: null, ui: { title: 'Keep', message: 'M', level: 'INFO' } },
        { id: 'b', createdAt: '2026-03-25T08:00:00.000Z', readAt: null, dismissedAt: '2026-03-25T09:30:00.000Z', ui: { title: 'Gone', message: 'M', level: 'INFO' } },
      ] as any,
    });

    expect(sections).toHaveLength(1);
    expect(sections[0].data.map((x) => x.id)).toEqual(['a']);
  });
});

