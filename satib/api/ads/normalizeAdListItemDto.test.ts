import { normalizeAdListItemDto } from './normalizeAdListItemDto';

describe('normalizeAdListItemDto', () => {
  it('maps snake_case category_id and coordinates', () => {
    const out = normalizeAdListItemDto({
      id: 'ad-1',
      title: 'T',
      status: 'PENDING_MODERATION',
      paid_status: [],
      category_id: 'leaf-cat-99',
      latitude: 55.75,
      longitude: 37.62,
      address_raw: 'Москва, Кремль',
      city_name: 'Москва',
    });
    expect(out).not.toBeNull();
    expect(out!.categoryId).toBe('leaf-cat-99');
    expect(out!.latitude).toBe(55.75);
    expect(out!.longitude).toBe(37.62);
    expect(out!.addressRaw).toBe('Москва, Кремль');
    expect(out!.city_name).toBe('Москва');
  });

  it('flattens nested location object', () => {
    const out = normalizeAdListItemDto({
      id: 'ad-2',
      status: 'ACTIVE',
      paid_status: [],
      location: {
        lat: 41.2,
        lng: 69.1,
        address: 'ул. Тест',
        city_name: 'Ташкент',
      },
    });
    expect(out!.latitude).toBe(41.2);
    expect(out!.longitude).toBe(69.1);
    expect(out!.address || out!.addressRaw).toBeTruthy();
  });

  it('maps subcategory_id when parent category_id is separate', () => {
    const out = normalizeAdListItemDto({
      id: 'ad-parent-leaf',
      title: 'T',
      status: 'ACTIVE',
      paid_status: [],
      category_id: 'parent-work',
      subcategory_id: 'leaf-vacancy',
    });
    expect(out).not.toBeNull();
    expect(out!.categoryId).toBe('parent-work');
    expect(out!.subcategoryId).toBe('leaf-vacancy');
  });

  it('maps category_ids array to categoryIdTrail', () => {
    const out = normalizeAdListItemDto({
      id: 'ad-trail',
      title: 'T',
      status: 'ACTIVE',
      paid_status: [],
      category_ids: ['p1', 'p2', 'leaf'],
    });
    expect(out!.categoryIdTrail).toEqual(['p1', 'p2', 'leaf']);
  });

  it('maps nested category object id into subcategoryId when flat id missing', () => {
    const out = normalizeAdListItemDto({
      id: 'ad-nested-cat',
      title: 'T',
      status: 'ACTIVE',
      paid_status: [],
      category: { id: 'only-nested-id', name: 'Лист' },
    });
    expect(out).not.toBeNull();
    expect(out!.subcategoryId).toBe('only-nested-id');
    expect(out!.category).toBe('Лист');
  });

  it('normalizes photo id/url aliases', () => {
    const out = normalizeAdListItemDto({
      id: 'ad-3',
      status: 'ACTIVE',
      paid_status: [],
      images: [{ photo_id: 'p1', photo_url: 'https://x/y.jpg', sort_order: 1 }],
    });
    expect(out!.photos).toHaveLength(1);
    const first = out!.photos?.[0];
    expect(first).toEqual({ id: 'p1', url: 'https://x/y.jpg', position: 1 });
  });

  it('keeps photo when only url is present (no id from API)', () => {
    const out = normalizeAdListItemDto({
      id: 'ad-no-photo-id',
      status: 'ACTIVE',
      paid_status: [],
      photos: [{ url: 'https://cdn.example/a.png' }],
    });
    expect(out!.photos).toHaveLength(1);
    expect(out!.photos![0].url).toBe('https://cdn.example/a.png');
    expect(out!.photos![0].id.startsWith('u:')).toBe(true);
  });

  it('maps string URLs in images array', () => {
    const out = normalizeAdListItemDto({
      id: 'ad-str-img',
      status: 'ACTIVE',
      paid_status: [],
      images: ['https://img.example/one.jpg'],
    });
    expect(out!.photos).toHaveLength(1);
    expect(out!.photos![0].url).toBe('https://img.example/one.jpg');
  });

  it('synthesizes photo from main_photo_url when photos array is empty', () => {
    const out = normalizeAdListItemDto({
      id: 'ad-cover-only',
      title: 'T',
      status: 'ACTIVE',
      paid_status: [],
      main_photo_url: 'https://cover.example/m.jpg',
    });
    expect(out!.photos).toHaveLength(1);
    expect(out!.photos![0]).toMatchObject({ url: 'https://cover.example/m.jpg', position: 0 });
    expect(out!.previewUrl).toBe('https://cover.example/m.jpg');
  });
});
