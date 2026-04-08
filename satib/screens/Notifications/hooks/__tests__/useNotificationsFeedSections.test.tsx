/* eslint-disable lingui/no-unlocalized-strings */
import { renderHook } from '@testing-library/react-native';

import { appRestyleThemeLight } from '@/theme/restyleTheme';

import { useNotificationsFeedSections } from '../useNotificationsFeedSections';

describe('useNotificationsFeedSections', () => {
  it('builds sections from pages and respects "now" for bucketing', () => {
    const colors = appRestyleThemeLight.colors;

    const now = new Date('2026-03-25T10:00:00.000Z');
    const pages = [
      {
        items: [
          { id: 'a', createdAt: '2026-03-25T09:00:00.000Z', readAt: null, dismissedAt: null, ui: { title: 'T1', message: 'M1', level: 'INFO' } },
          { id: 'b', createdAt: '2026-03-24T09:00:00.000Z', readAt: null, dismissedAt: null, ui: { title: 'T2', message: 'M2', level: 'SUCCESS' } },
        ],
      },
    ] as any;

    const { result } = renderHook(() =>
      useNotificationsFeedSections({
        pages,
        colors,
        labels: { today: 'Сегодня', yesterday: 'Вчера', earlier: 'Ранее' },
        formatTime: () => 't',
        fallbackTitle: 'Уведомление',
        now,
      })
    );

    expect(result.current.map((s) => s.id)).toEqual(['today', 'yesterday']);
    expect(result.current[0].data[0].title).toBe('T1');
    expect(result.current[1].data[0].title).toBe('T2');
  });
});

