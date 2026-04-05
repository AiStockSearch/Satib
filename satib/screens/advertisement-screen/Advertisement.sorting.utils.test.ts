/* eslint-disable lingui/no-unlocalized-strings */
import { sortAdvertisements } from './Advertisement.sorting.utils';
import type { AdvertisementItemModel } from '@/types/advertisementScreen.types';

function item(overrides: Partial<AdvertisementItemModel>): AdvertisementItemModel {
  return {
    id: overrides.id ?? 'ad-1',
    title: 'ad',
    priceText: '100',
    locationText: 'Tashkent',
    status: 'active',
    statusText: 'active',
    counts: { views: 0, likes: 0, calls: 0, messages: 0 },
    ...overrides,
  };
}

describe('sortAdvertisements', () => {
  it('sorts by new (createdAt desc)', () => {
    const input = [
      item({ id: '1', createdAt: '2026-03-20T10:00:00.000Z' }),
      item({ id: '2', createdAt: '2026-03-22T10:00:00.000Z' }),
      item({ id: '3', createdAt: '2026-03-21T10:00:00.000Z' }),
    ];
    expect(sortAdvertisements(input, 'new').map((x) => x.id)).toEqual(['2', '3', '1']);
  });

  it('sorts by old (createdAt asc)', () => {
    const input = [
      item({ id: '1', createdAt: '2026-03-20T10:00:00.000Z' }),
      item({ id: '2', createdAt: '2026-03-22T10:00:00.000Z' }),
      item({ id: '3', createdAt: '2026-03-21T10:00:00.000Z' }),
    ];
    expect(sortAdvertisements(input, 'old').map((x) => x.id)).toEqual(['1', '3', '2']);
  });

  it('keeps original order for new/old when no valid createdAt', () => {
    const input = [item({ id: '1' }), item({ id: '2', createdAt: 'invalid' }), item({ id: '3' })];
    expect(sortAdvertisements(input, 'new').map((x) => x.id)).toEqual(['1', '2', '3']);
    expect(sortAdvertisements(input, 'old').map((x) => x.id)).toEqual(['1', '2', '3']);
  });

  it('sorts by positive score desc', () => {
    const input = [item({ id: '1', score: -10 }), item({ id: '2', score: 6 }), item({ id: '3', score: 1 })];
    expect(sortAdvertisements(input, 'positive').map((x) => x.id)).toEqual(['2', '3', '1']);
  });

  it('sorts by negative score asc', () => {
    const input = [item({ id: '1', score: -10 }), item({ id: '2', score: 6 }), item({ id: '3', score: 1 })];
    expect(sortAdvertisements(input, 'negative').map((x) => x.id)).toEqual(['1', '3', '2']);
  });

  it('sorts with-photo first', () => {
    const input = [item({ id: '1', hasPhoto: false }), item({ id: '2', hasPhoto: true }), item({ id: '3', hasPhoto: false })];
    expect(sortAdvertisements(input, 'with-photo').map((x) => x.id)).toEqual(['2', '1', '3']);
  });

  it('returns empty for empty input', () => {
    expect(sortAdvertisements([], 'new')).toEqual([]);
  });

  it('default keeps input order', () => {
    const input = [
      item({ id: '1', createdAt: '2026-03-20T10:00:00.000Z' }),
      item({ id: '2', createdAt: '2026-03-22T10:00:00.000Z' }),
    ];
    expect(sortAdvertisements(input, 'default').map((x) => x.id)).toEqual(['1', '2']);
  });
});
