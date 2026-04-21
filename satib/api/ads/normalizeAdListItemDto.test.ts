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

  it('maps district_name and location_line from top-level snake_case', () => {
    const out = normalizeAdListItemDto({
      id: 'ad-loc-line',
      title: 'T',
      status: 'ACTIVE',
      paid_status: [],
      district_name: 'Чиланзарский р-н',
      location_text: 'Ташкент, Юнусабад',
    });
    expect(out!.district_name).toBe('Чиланзарский р-н');
    expect(out!.location_line).toBe('Ташкент, Юнусабад');
  });

  it('maps district and location_line from nested location', () => {
    const out = normalizeAdListItemDto({
      id: 'ad-loc-nested',
      title: 'T',
      status: 'ACTIVE',
      paid_status: [],
      location: {
        city_name: 'Самарканд',
        district: 'Сиабский р-н',
        location_text: 'Самарканд, вокзал',
      },
    });
    expect(out!.city_name).toBe('Самарканд');
    expect(out!.district_name).toBe('Сиабский р-н');
    expect(out!.location_line).toBe('Самарканд, вокзал');
  });

  it('maps isPinned and OpenAPI-like list item fields', () => {
    const out = normalizeAdListItemDto({
      id: '0e2de844-40d7-4e3f-a476-009187b5a7f8',
      title: 'iPhone 13 Pro',
      status: 'ACTIVE',
      paid_status: [{ id: 'p1', code: 'PINNED', active_from: '2026-01-22T10:15:30.000Z', active_until: '2026-02-22T10:15:30.000Z', auto_renew: false, status: 'ACTIVE' }],
      region: 'TASHKENT',
      region_name: 'Tashkent',
      city_name: 'Chilonzor',
      address: 'Uzbekistan, Tashkent',
      address_raw: 'сырой адрес из формы',
      lat: 41.311081,
      lng: 69.240562,
      is_pinned: true,
      category: { id: 'cat-1', name: 'Телефоны' },
    });
    expect(out).not.toBeNull();
    expect(out!.isPinned).toBe(true);
    expect(out!.paidStatus[0]?.code).toBe('PINNED');
    expect(out!.addressRaw).toBe('сырой адрес из формы');
    expect(out!.latitude).toBe(41.311081);
    expect(out!.longitude).toBe(69.240562);
    expect(out!.category).toBe('Телефоны');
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

  it('maps flat numeric price and currency', () => {
    const out = normalizeAdListItemDto({
      id: 'ad-flat-price',
      status: 'ACTIVE',
      paid_status: [],
      price: 43244,
      currency: 'UZS',
    });
    expect(out!.price).toBe(43244);
    expect(out!.currency).toBe('UZS');
  });

  it('maps nested price.display amount and currency', () => {
    const out = normalizeAdListItemDto({
      id: 'ad-nested-display-price',
      status: 'ACTIVE',
      paid_status: [],
      price: {
        display: { amount: 43244, currency: 'UZS', is_converted: false },
        original: { amount: 43244, currency: 'UZS' },
      },
    });
    expect(out!.price).toBe(43244);
    expect(out!.currency).toBe('UZS');
  });

  it('falls back to nested price.original amount when display missing', () => {
    const out = normalizeAdListItemDto({
      id: 'ad-nested-original-price',
      status: 'ACTIVE',
      paid_status: [],
      price: {
        original: { amount: 100500, currency: 'USD' },
      },
    });
    expect(out!.price).toBe(100500);
    expect(out!.currency).toBe('USD');
  });

  it('maps flat snake_case price aliases', () => {
    const out = normalizeAdListItemDto({
      id: 'ad-snake-price',
      status: 'ACTIVE',
      paid_status: [],
      price_amount: '78000',
      price_currency: 'UZS',
    });
    expect(out!.price).toBe(78000);
    expect(out!.currency).toBe('UZS');
  });

  it('maps price object amount/value aliases', () => {
    const amountOut = normalizeAdListItemDto({
      id: 'ad-price-amount',
      status: 'ACTIVE',
      paid_status: [],
      price: { amount: 99100, currency: 'USD' },
    });
    expect(amountOut!.price).toBe(99100);
    expect(amountOut!.currency).toBe('USD');

    const valueOut = normalizeAdListItemDto({
      id: 'ad-price-value',
      status: 'ACTIVE',
      paid_status: [],
      price: { value: 55000, currency: 'UZS' },
    });
    expect(valueOut!.price).toBe(55000);
    expect(valueOut!.currency).toBe('UZS');
  });

  it('maps price mode flags from nested options object', () => {
    const out = normalizeAdListItemDto({
      id: 'ad-options-flags',
      status: 'ACTIVE',
      paid_status: [],
      options: {
        is_free: false,
        exchange_possible: false,
        negotiable: true,
      },
    });
    expect(out!.isFree).toBe(false);
    expect(out!.isExchange).toBe(false);
    expect(out!.isNegotiable).toBe(true);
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
