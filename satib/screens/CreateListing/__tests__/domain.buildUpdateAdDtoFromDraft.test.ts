import type { ListingWizardDraft } from '@/features/listing-wizard';
import { initialListingWizardDraft } from '@/features/listing-wizard/model/listingWizardState';

import { buildUpdateAdDtoFromDraft } from '../domain/build-update-ad-dto/buildUpdateAdDtoFromDraft';
import { LISTING_REMOTE_PHOTO_ID_PREFIX } from '../domain/listingRemoteMediaIds';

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
});
