import type { ListingWizardDraft } from '@/features/listing-wizard';
import { initialListingWizardDraft } from '@/features/listing-wizard/model/listingWizardState';

import { runListingAdPersistPhase } from '../domain/listingAdSubmit/runListingAdPersistPhase';
import { LISTING_REMOTE_PHOTO_ID_PREFIX } from '../domain/listingRemoteMediaIds';

describe('runListingAdPersistPhase', () => {
  const settings = { market: 'uz', locale: 'ru', versionById: 1, versionTree: '1' } as any;

  it('returns blocked missing_location when coordinates absent', async () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      categoryId: 'cat',
      location: { latitude: null, longitude: null, addressLabel: 'x', cityName: 'Ташкент' },
    } as any;
    const resolveLocation = jest.fn();
    const createAd = jest.fn();
    const updateAd = jest.fn();

    const res = await runListingAdPersistPhase({
      draft,
      settings,
      intent: { kind: 'create' },
      uploadedById: {},
      ports: { resolveLocation, createAd, updateAd },
    });

    expect(res).toEqual({ kind: 'blocked', reason: 'missing_location' });
    expect(resolveLocation).not.toHaveBeenCalled();
  });

  it('create: calls resolve then createAd on success', async () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: 'T',
      description: 'D',
      categoryId: 'cat',
      priceAmount: '10',
      options: { ...initialListingWizardDraft.options, negotiable: false, exchangePossible: false },
      location: {
        latitude: 1,
        longitude: 2,
        addressLabel: 'ул. Навои, дом 10',
        cityName: 'Ташкент',
        districtName: 'Юнусабадский район',
        street: 'Навои',
        houseNumber: '10',
        postalCode: '100000',
      },
    } as any;
    const resolved = { region_code: 'tashkent', region_name_ru: 'Ташкент', country_code: 'UZ' };
    const resolveLocation = jest.fn(async () => resolved);
    const createAd = jest.fn(async () => ({ id: 'new' }));
    const updateAd = jest.fn();

    const res = await runListingAdPersistPhase({
      draft,
      settings,
      intent: { kind: 'create' },
      uploadedById: {},
      ports: { resolveLocation, createAd, updateAd },
    });

    expect(res).toEqual({ kind: 'success', adId: 'new', diagnostics: { regionResolveSource: 'by_code' } });
    expect(resolveLocation).toHaveBeenCalledWith({ latitude: 1, longitude: 2 });
    expect(createAd).toHaveBeenCalledTimes(1);
    expect(updateAd).not.toHaveBeenCalled();
  });

  it('update: calls updateAd with ad id', async () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      title: '0123456789012345',
      categoryId: 'cat',
      description: '01234567890123456789012345678901234567890',
      location: {
        latitude: 41,
        longitude: 69,
        addressLabel: 'ул. Абая, дом 7',
        cityName: 'Ташкент',
        districtName: 'Шайхантахурский район',
        street: 'Абая',
        houseNumber: '7',
        postalCode: '100011',
      },
      photoIds: [`${LISTING_REMOTE_PHOTO_ID_PREFIX}a`],
      mediaById: {},
    };
    const resolveLocation = jest.fn(async () => ({ region_code: 'tashkent', country_code: 'UZ' }));
    const createAd = jest.fn();
    const updateAd = jest.fn(async () => ({}));

    const res = await runListingAdPersistPhase({
      draft,
      settings,
      intent: { kind: 'update', adId: 'ad-99' },
      uploadedById: {},
      ports: { resolveLocation, createAd, updateAd },
    });

    expect(res).toEqual({ kind: 'success', adId: 'ad-99', diagnostics: { regionResolveSource: 'by_code' } });
    expect(updateAd).toHaveBeenCalledWith('ad-99', expect.objectContaining({ title: '0123456789012345' }));
    expect(createAd).not.toHaveBeenCalled();
  });

  it('returns failed when resolveLocation throws', async () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      categoryId: 'cat',
      location: {
        latitude: 1,
        longitude: 2,
        addressLabel: 'ул. Фирдавси, дом 15',
        cityName: 'Ташкент',
        districtName: 'Яшнабадский район',
        street: 'Фирдавси',
        houseNumber: '15',
        postalCode: '100015',
      },
    } as any;
    const err = new Error('net');
    const resolveLocation = jest.fn(async () => {
      throw err;
    });

    const res = await runListingAdPersistPhase({
      draft,
      settings,
      intent: { kind: 'create' },
      uploadedById: {},
      ports: { resolveLocation, createAd: jest.fn(), updateAd: jest.fn() },
    });

    expect(res).toEqual({ kind: 'failed', error: err });
  });

  it('returns blocked when builder rejects draft', async () => {
    const draft: ListingWizardDraft = {
      ...initialListingWizardDraft,
      location: {
        latitude: 1,
        longitude: 2,
        addressLabel: 'ул. Мукими, дом 5',
        cityName: 'Ташкент',
        districtName: 'Яккасарайский район',
        street: 'Мукими',
        houseNumber: '5',
        postalCode: '100100',
      },
    } as any;
    const resolveLocation = jest.fn(async () => ({ region_code: 'tashkent', country_code: 'UZ' }));

    const res = await runListingAdPersistPhase({
      draft,
      settings,
      intent: { kind: 'create' },
      uploadedById: {},
      ports: { resolveLocation, createAd: jest.fn(), updateAd: jest.fn() },
    });

    expect(res).toEqual({
      kind: 'blocked',
      reason: 'missing_category',
      diagnostics: { regionResolveSource: undefined },
    });
  });
});
