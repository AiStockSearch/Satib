import type { AdListItemDto } from '@/api/ads/ads.types';

import { mapBackendToUiItem } from '../../myAds/advertisementMyAdsMapping';

const SORT_KEY = 'new' as const;

function paid(
  code: string,
  activeUntil: string,
  activeFrom = '2026-01-01T00:00:00.000Z',
): AdListItemDto['paidStatus'][number] {
  return {
    id: `paid-${code}`,
    code,
    activeFrom,
    activeUntil,
    autoRenew: false,
    status: 'ACTIVE',
  };
}

function baseDto(overrides: Partial<AdListItemDto> = {}): AdListItemDto {
  return {
    id: 'ad-1',
    title: 'Item',
    status: 'ACTIVE',
    paidStatus: [],
    price: 1000,
    views: 3,
    ...overrides,
  };
}

describe('mapBackendToUiItem', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-03-27T12:00:00.000Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('maps ACTIVE without active promotion to active + generic copy', () => {
    const m = mapBackendToUiItem(baseDto(), SORT_KEY);
    expect(m.status).toBe('active');
    expect(m.statusText).toBe('Активно');
    expect(m.statusHint).toBeUndefined();
  });

  it('maps ACTIVE with future paid promotion to advertised and collects codes', () => {
    const m = mapBackendToUiItem(
      baseDto({
        paidStatus: [paid('TOP', '2026-04-27T00:00:00.000Z')],
      }),
      SORT_KEY,
    );
    expect(m.status).toBe('advertised');
    expect(m.paidStatusCodes).toEqual(['TOP']);
    expect(m.statusHint).toContain('До конца продвижения');
  });

  it('uses activeUntil for "ещё N дней" on active listing', () => {
    const m = mapBackendToUiItem(
      baseDto({
        paidStatus: [paid('X', '2026-03-30T12:00:00.000Z')],
      }),
      SORT_KEY,
    );
    expect(m.status).toBe('advertised');
    expect(m.statusText).toMatch(/Активно еще 3 дня/);
  });

  it('maps PENDING_MODERATION to moderation', () => {
    const m = mapBackendToUiItem(baseDto({ status: 'PENDING_MODERATION' }), SORT_KEY);
    expect(m.status).toBe('moderation');
    expect(m.statusText).toBe('Проверяется модератором');
  });

  it('maps ARCHIVED to withdrawn', () => {
    const m = mapBackendToUiItem(baseDto({ status: 'ARCHIVED' }), SORT_KEY);
    expect(m.status).toBe('withdrawn');
    expect(m.statusText).toBe('Объявление в архиве');
  });

  it('maps BLOCKED and REJECTED to withdrawn', () => {
    expect(mapBackendToUiItem(baseDto({ status: 'BLOCKED' }), SORT_KEY).status).toBe('withdrawn');
    expect(mapBackendToUiItem(baseDto({ status: 'REJECTED' }), SORT_KEY).status).toBe('withdrawn');
  });

  it('maps unknown backend status to inactive', () => {
    const m = mapBackendToUiItem(baseDto({ status: 'DRAFT' }), SORT_KEY);
    expect(m.status).toBe('inactive');
    expect(m.statusText).toBe('Публикация приостановлена');
  });

  it('formats fixed price as compact with сум suffix', () => {
    const m = mapBackendToUiItem(baseDto({ price: 1234567, currency: 'сум' }), SORT_KEY);
    expect(m.priceText).toBe('1,2 млн сум');
  });

  it('renders "Бесплатно" when isFree', () => {
    const m = mapBackendToUiItem(baseDto({ isFree: true, price: undefined }), SORT_KEY);
    expect(m.priceText).toBe('Бесплатно');
  });

  it('renders "Обмен" when isExchange', () => {
    const m = mapBackendToUiItem(baseDto({ isExchange: true, price: undefined }), SORT_KEY);
    expect(m.priceText).toBe('Обмен');
  });

  it('renders "Договорная" when isNegotiable', () => {
    const m = mapBackendToUiItem(baseDto({ isNegotiable: true, price: undefined }), SORT_KEY);
    expect(m.priceText).toBe('Договорная');
  });

  it('renders "Цена не указана" when neither flags nor price are present', () => {
    const m = mapBackendToUiItem(baseDto({ price: undefined, currency: undefined }), SORT_KEY);
    expect(m.priceText).toBe('Цена не указана');
  });

  it('uses currency code when provided', () => {
    const m = mapBackendToUiItem(baseDto({ price: 5500000, currency: 'UZS' }), SORT_KEY);
    expect(m.priceText).toBe('5,5 млн UZS');
  });

  it('sorts photos by position and builds photoUrls + thumbnail', () => {
    const m = mapBackendToUiItem(
      baseDto({
        previewUrl: null,
        photos: [
          { id: 'a', position: 2, url: 'https://c.example/2' },
          { id: 'b', position: 0, url: 'https://c.example/0' },
          { id: 'c', position: 1, url: 'https://c.example/1' },
        ],
      }),
      SORT_KEY,
    );
    expect(m.photoUrls).toEqual(['https://c.example/0', 'https://c.example/1', 'https://c.example/2']);
    expect(m.thumbnailUrl).toBe('https://c.example/0');
    expect(m.hasPhoto).toBe(true);
  });

  it('prefers previewUrl as thumbnail when present', () => {
    const m = mapBackendToUiItem(
      baseDto({
        previewUrl: 'https://pv.example/p.jpg',
        photos: [{ id: 'a', position: 0, url: 'https://c.example/0' }],
      }),
      SORT_KEY,
    );
    expect(m.thumbnailUrl).toBe('https://pv.example/p.jpg');
  });

  it('normalizes addressRaw whitespace and falls back to city + region', () => {
    const fromRaw = mapBackendToUiItem(
      baseDto({ addressRaw: '  Ташкент ,  центр  ', city_name: 'X', region_name: 'Y' }),
      SORT_KEY,
    );
    expect(fromRaw.locationText).toBe('Ташкент , центр');

    const fromCity = mapBackendToUiItem(
      baseDto({ addressRaw: '', address: '', city_name: 'Ташкент', region_name: 'Регион' }),
      SORT_KEY,
    );
    expect(fromCity.locationText).toBe('Ташкент, Регион');
  });
});
