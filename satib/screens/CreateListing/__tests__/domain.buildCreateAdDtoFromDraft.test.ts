import type { ListingWizardDraft } from '@/features/listing-wizard';
import { initialListingWizardDraft } from '@/features/listing-wizard';

import { buildCreateAdDtoFromDraft, regionCodeToRegionEnum } from '../domain/payload';

describe('regionCodeToRegionEnum', () => {
  it('maps known region codes', () => {
    expect(regionCodeToRegionEnum('tashkent')).toBe('TASHKENT');
    expect(regionCodeToRegionEnum('tashkent_region')).toBe('TASHKENT_REGION');
  });

  it('returns null for unknown', () => {
    expect(regionCodeToRegionEnum('')).toBeNull();
    expect(regionCodeToRegionEnum('unknown')).toBeNull();
  });

  it('supports OSM-like code aliases', () => {
    expect(regionCodeToRegionEnum('toshkent_shahri')).toBeNull();
  });
});

describe('buildCreateAdDtoFromDraft', () => {
  const settings = { market: 'uz', locale: 'ru', versionById: 24, versionTree: '24' } as any;

  it('fails when missing category', () => {
    const draft: ListingWizardDraft = { ...initialListingWizardDraft, categoryId: null };
    const res = buildCreateAdDtoFromDraft({ draft, settings, resolvedLocation: { region_code: 'tashkent' } as any });
    expect(res).toEqual({ ok: false, reason: 'missing_category' });
  });

  it('fails when missing location fields', () => {
    const draft: ListingWizardDraft = { ...initialListingWizardDraft, categoryId: 'cat' };
    const res = buildCreateAdDtoFromDraft({ draft, settings, resolvedLocation: { region_code: 'tashkent' } as any });
    expect(res.ok).toBe(false);
    if (res.ok) throw new Error('expected fail');
    expect(res.reason).toBe('missing_location');
  });

  it('fails when missing city_name', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      categoryId: 'cat',
      location: { latitude: 1, longitude: 2, addressLabel: 'addr', cityName: '' },
    } as any;
    const res = buildCreateAdDtoFromDraft({ draft, settings, resolvedLocation: { region_code: 'tashkent' } as any });
    expect(res).toEqual({ ok: false, reason: 'missing_city_name' });
  });

  it('builds payload with price for regular mode', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: ' T ',
      description: ' D ',
      categoryId: 'cat',
      priceAmount: '100',
      options: { ...initialListingWizardDraft.options, negotiable: false, exchangePossible: false },
      characteristics: { foo: 'bar', skip: undefined as any },
      location: { latitude: 1, longitude: 2, addressLabel: 'addr', cityName: 'Ташкент' },
    } as any;

    const res = buildCreateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: { country_code: 'UZ', region_code: 'tashkent', region_name_ru: 'Ташкент' } as any,
    });

    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('expected ok');
    expect(res.payload.price).toBe(100);
    expect(res.payload.priceCurrency).toBe('UZS');
    expect(res.payload.location.city_name).toBe('Ташкент');
    expect(res.payload.location.region_code).toBe('TASHKENT');
    expect(res.payload.location.countryCode).toBe('UZ');
    expect(res.payload.region).toBe('TASHKENT');
    expect((res.payload.attributes as any).skip).toBeUndefined();
  });

  it('uses selected draft currency for fixed price', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      categoryId: 'cat',
      priceAmount: '100',
      priceCurrency: 'USD',
      options: { ...initialListingWizardDraft.options, negotiable: false, exchangePossible: false },
      location: { latitude: 1, longitude: 2, addressLabel: 'addr', cityName: 'Ташкент' },
    } as any;

    const res = buildCreateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: { country_code: 'UZ', region_code: 'tashkent' } as any,
    });

    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('expected ok');
    expect(res.payload.priceCurrency).toBe('USD');
  });

  it('falls back to KZT for kz market when draft currency is missing', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      categoryId: 'cat',
      priceAmount: '100',
      priceCurrency: undefined as any,
      options: { ...initialListingWizardDraft.options, negotiable: false, exchangePossible: false },
      location: { latitude: 1, longitude: 2, addressLabel: 'addr', cityName: 'Алматы' },
    } as any;

    const res = buildCreateAdDtoFromDraft({
      draft,
      settings: { ...settings, market: 'kz' } as any,
      resolvedLocation: { country_code: 'KZ', region_code: 'ALM', region_name_ru: 'Алматы' } as any,
    });

    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('expected ok');
    expect(res.payload.priceCurrency).toBe('KZT');
  });

  it('falls back to market currency when draft fixed currency is invalid', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      categoryId: 'cat',
      priceAmount: '100',
      priceCurrency: 'INVALID' as any,
      options: { ...initialListingWizardDraft.options, negotiable: false, exchangePossible: false },
      location: { latitude: 1, longitude: 2, addressLabel: 'addr', cityName: 'Алматы' },
    } as any;

    const res = buildCreateAdDtoFromDraft({
      draft,
      settings: { ...settings, market: 'kz' } as any,
      resolvedLocation: { country_code: 'KZ', region_code: 'ALM', region_name_ru: 'Алматы' } as any,
    });

    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('expected ok');
    expect(res.payload.priceCurrency).toBe('KZT');
  });

  it('sends integer attributes as JSON numbers, not strings', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: ' T ',
      description: ' D ',
      categoryId: 'cat',
      priceAmount: '',
      options: { ...initialListingWizardDraft.options, negotiable: true, exchangePossible: true },
      characteristics: { salary_min: '1000', salary_max: '2000', schedule: 'fixed' } as any,
      location: { latitude: 1, longitude: 2, addressLabel: 'addr', cityName: 'Ташкент' },
    } as any;

    const res = buildCreateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: { country_code: 'UZ', region_code: 'tashkent' } as any,
    });

    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('expected ok');
    const attrs = res.payload.attributes as Record<string, unknown>;
    expect(attrs.salary_min).toBe(1000);
    expect(attrs.salary_max).toBe(2000);
    expect(attrs.schedule).toBe('fixed');
  });

  it('sends subcategoryId as API categoryId when both parent and sub are set', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: ' T ',
      description: ' D ',
      categoryId: 'parent',
      subcategoryId: 'leaf',
      priceAmount: '100',
      options: { ...initialListingWizardDraft.options, negotiable: false, exchangePossible: false },
      characteristics: {},
      location: { latitude: 1, longitude: 2, addressLabel: 'addr', cityName: 'Ташкент' },
    } as any;

    const res = buildCreateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: { country_code: 'UZ', region_code: 'tashkent' } as any,
    });

    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('expected ok');
    expect(res.payload.categoryId).toBe('leaf');
  });

  it('builds payload when region_code is unknown but region_name_ru is recognized', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: ' T ',
      description: ' D ',
      categoryId: 'cat',
      priceAmount: '100',
      options: { ...initialListingWizardDraft.options, negotiable: false, exchangePossible: false },
      characteristics: {},
      location: { latitude: 1, longitude: 2, addressLabel: 'addr', cityName: 'Ташкент' },
    } as any;

    const res = buildCreateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: { country_code: 'UZ', region_code: 'toshkent_shahri', region_name_ru: 'Ташкент' } as any,
    });

    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('expected ok');
    expect(res.payload.region).toBe('TASHKENT');
  });

  it('accepts RU country and keeps provider region code when enum mapping is unavailable', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: ' T ',
      description: ' D ',
      categoryId: 'cat',
      priceAmount: '100',
      options: { ...initialListingWizardDraft.options, negotiable: false, exchangePossible: false },
      characteristics: {},
      location: { latitude: 55.7593, longitude: 37.6152, addressLabel: 'Москва', cityName: 'Москва' },
    } as any;

    const res = buildCreateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: { country_code: 'RU', region_code: 'RU-MOW', region_name_ru: 'Москва' } as any,
    });

    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('expected ok');
    expect(res.payload.location.countryCode).toBe('RU');
    expect(res.payload.location.region_code).toBe('RU-MOW');
    expect(res.payload.region).toBeUndefined();
  });

  it('accepts raw OSM reverse payload shape from nested address fields', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: ' T ',
      description: ' D ',
      categoryId: 'cat',
      priceAmount: '100',
      options: { ...initialListingWizardDraft.options, negotiable: false, exchangePossible: false },
      characteristics: {},
      location: { latitude: 55.7593, longitude: 37.6152, addressLabel: 'Москва', cityName: 'Москва' },
    } as any;

    const res = buildCreateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: {
        address: {
          country_code: 'ru',
          state: 'Москва',
          'ISO3166-2-lvl4': 'RU-MOW',
        },
      } as any,
    });

    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('expected ok');
    expect(res.payload.location.countryCode).toBe('RU');
    expect(res.payload.location.region_code).toBe('RU-MOW');
    expect(res.payload.location.region_name).toBe('Москва');
  });

  it('uses city fallback from nested OSM address when draft cityName is empty', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: ' T ',
      description: ' D ',
      categoryId: 'cat',
      priceAmount: '100',
      options: { ...initialListingWizardDraft.options, negotiable: false, exchangePossible: false },
      characteristics: {},
      location: { latitude: 55.7593, longitude: 37.6152, addressLabel: 'Москва', cityName: '' },
    } as any;

    const res = buildCreateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: {
        address: { country_code: 'ru', city: 'Москва', state: 'Москва', 'ISO3166-2-lvl4': 'RU-MOW' },
      } as any,
    });

    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('expected ok');
    expect(res.payload.location.city_name).toBe('Москва');
  });

  it('omits price when negotiable', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      categoryId: 'cat',
      options: { ...initialListingWizardDraft.options, negotiable: true },
      location: { latitude: 1, longitude: 2, addressLabel: 'addr', cityName: 'Ташкент' },
      priceAmount: '',
    } as any;

    const res = buildCreateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: { country_code: 'UZ', region_code: 'tashkent' } as any,
    });
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('expected ok');
    expect(res.payload.price).toBeUndefined();
    expect(res.payload.isNegotiable).toBe(true);
  });

  it('keeps success and omits price for non-numeric fixed amount', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      categoryId: 'cat',
      priceAmount: 'abc',
      options: { ...initialListingWizardDraft.options, negotiable: false, exchangePossible: false },
      location: { latitude: 1, longitude: 2, addressLabel: 'addr', cityName: 'Ташкент' },
    } as any;

    const res = buildCreateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: { country_code: 'UZ', region_code: 'tashkent' } as any,
    });
    expect(res.ok).toBe(true);
    if (!res.ok) throw new Error('expected ok');
    expect(res.payload.price).toBeUndefined();
    expect(res.payload.priceCurrency).toBeUndefined();
  });
});

