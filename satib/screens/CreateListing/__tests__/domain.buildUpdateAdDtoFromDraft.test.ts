import type { ListingWizardDraft } from '@/features/listing-wizard';
import { initialListingWizardDraft } from '@/features/listing-wizard/model/listingWizardState';

import { buildUpdateAdDtoFromDraft } from '../domain/payload';
import { LISTING_REMOTE_PHOTO_ID_PREFIX } from '../domain/media';

describe('buildUpdateAdDtoFromDraft', () => {
  const settings = { market: 'uz' } as any;

  it('builds payload with photoOrder for remote srv ids', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: '0123456789012345',
      categoryId: 'cat',
      description: '01234567890123456789012345678901234567890',
      location: {
        latitude: 41,
        longitude: 69,
        addressLabel: 'Addr',
        cityName: 'Ташкент',
        regionName: 'Таш. обл.',
      },
      photoIds: [`${LISTING_REMOTE_PHOTO_ID_PREFIX}a`, `${LISTING_REMOTE_PHOTO_ID_PREFIX}b`],
      mediaById: {},
    };
    const res = buildUpdateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: { country_code: 'UZ', region_code: 'tashkent' } as any,
      uploadedById: {},
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.payload.photoOrder).toEqual(['a', 'b']);
    }
  });

  it('prefers subcategoryId for API categoryId', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: '0123456789012345',
      categoryId: 'parent',
      subcategoryId: 'leaf',
      description: '01234567890123456789012345678901234567890',
      location: {
        latitude: 41,
        longitude: 69,
        addressLabel: 'Addr',
        cityName: 'Ташкент',
      },
      photoIds: [`${LISTING_REMOTE_PHOTO_ID_PREFIX}x`],
      mediaById: {},
    };
    const res = buildUpdateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: { country_code: 'UZ', region_code: 'tashkent' } as any,
      uploadedById: {},
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.payload.categoryId).toBe('leaf');
    }
  });

  it('skips local photos without upload ref and still builds payload (partial photoOrder)', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: '0123456789012345',
      categoryId: 'cat',
      description: '01234567890123456789012345678901234567890',
      location: {
        latitude: 41,
        longitude: 69,
        addressLabel: 'Addr',
        cityName: 'Ташкент',
      },
      photoIds: [`${LISTING_REMOTE_PHOTO_ID_PREFIX}a`, 'local-missing-upload'],
      mediaById: {},
    };
    const res = buildUpdateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: { country_code: 'UZ', region_code: 'tashkent' } as any,
      uploadedById: {},
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.payload.photoOrder).toEqual(['a']);
    }
  });

  it('uses uploaded ref for local photo id', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: '0123456789012345',
      categoryId: 'cat',
      description: '01234567890123456789012345678901234567890',
      location: {
        latitude: 41,
        longitude: 69,
        addressLabel: 'Addr',
        cityName: 'Ташкент',
      },
      photoIds: ['local-1'],
      mediaById: {},
    };
    const res = buildUpdateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: { country_code: 'UZ', region_code: 'tashkent' } as any,
      uploadedById: { 'local-1': { serverId: 'srv-new', kind: 'photo' } },
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.payload.photoOrder).toEqual(['srv-new']);
    }
  });

  it('builds payload when region_code is unknown but region_name_ru is recognized', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: '0123456789012345',
      categoryId: 'cat',
      description: '01234567890123456789012345678901234567890',
      location: {
        latitude: 41,
        longitude: 69,
        addressLabel: 'Addr',
        cityName: 'Ташкент',
      },
      photoIds: [],
      mediaById: {},
    };
    const res = buildUpdateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: { country_code: 'UZ', region_code: 'toshkent_shahri', region_name_ru: 'Ташкент' } as any,
      uploadedById: {},
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.payload.region).toBe('TASHKENT');
    }
  });

  it('accepts KZ country and keeps provider region code when enum mapping is unavailable', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: '0123456789012345',
      categoryId: 'cat',
      description: '01234567890123456789012345678901234567890',
      location: {
        latitude: 43.2389,
        longitude: 76.8897,
        addressLabel: 'Алматы',
        cityName: 'Алматы',
      },
      photoIds: [],
      mediaById: {},
    };
    const res = buildUpdateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: { country_code: 'KZ', region_code: 'KZ-ALA', region_name_ru: 'Алматы' } as any,
      uploadedById: {},
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.payload.location.countryCode).toBe('KZ');
      expect(res.payload.location.region_code).toBe('KZ-ALA');
      expect(res.payload.region).toBeUndefined();
    }
  });

  it('accepts raw OSM reverse payload shape from nested address fields in update DTO', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: '0123456789012345',
      categoryId: 'cat',
      description: '01234567890123456789012345678901234567890',
      location: {
        latitude: 55.7593,
        longitude: 37.6152,
        addressLabel: 'Москва',
        cityName: 'Москва',
      },
      photoIds: [],
      mediaById: {},
    };
    const res = buildUpdateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: {
        address: {
          country_code: 'ru',
          state: 'Москва',
          'ISO3166-2-lvl4': 'RU-MOW',
        },
      } as any,
      uploadedById: {},
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.payload.location.countryCode).toBe('RU');
      expect(res.payload.location.region_code).toBe('RU-MOW');
      expect(res.payload.location.region_name).toBe('Москва');
    }
  });

  it('uses city fallback from nested OSM address in update DTO when draft cityName is empty', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: '0123456789012345',
      categoryId: 'cat',
      description: '01234567890123456789012345678901234567890',
      location: {
        latitude: 55.7593,
        longitude: 37.6152,
        addressLabel: 'Москва',
        cityName: '',
      },
      photoIds: [],
      mediaById: {},
    };
    const res = buildUpdateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: {
        address: { country_code: 'ru', city: 'Москва', state: 'Москва', 'ISO3166-2-lvl4': 'RU-MOW' },
      } as any,
      uploadedById: {},
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.payload.location.city_name).toBe('Москва');
    }
  });

  it('keeps success and omits price for non-numeric fixed amount in update DTO', () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: '0123456789012345',
      categoryId: 'cat',
      description: '01234567890123456789012345678901234567890',
      priceAmount: 'abc',
      options: { ...initialListingWizardDraft.options, negotiable: false, exchangePossible: false },
      location: {
        latitude: 41,
        longitude: 69,
        addressLabel: 'Addr',
        cityName: 'Ташкент',
      },
      photoIds: [],
      mediaById: {},
    };

    const res = buildUpdateAdDtoFromDraft({
      draft,
      settings,
      resolvedLocation: { country_code: 'UZ', region_code: 'tashkent' } as any,
      uploadedById: {},
    });

    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.payload.price).toBeUndefined();
      expect(res.payload.priceCurrency).toBeUndefined();
    }
  });
});
