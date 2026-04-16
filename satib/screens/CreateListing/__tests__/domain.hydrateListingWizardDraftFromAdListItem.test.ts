import { normalizeAdListItemDto, type AdListItemDto } from '@/api/ads';

import { hydrateListingWizardDraftFromAdListItem } from '../domain/hydrate-listing-wizard-draft-from-ad-list-item/hydrateListingWizardDraftFromAdListItem';
import { LISTING_REMOTE_PHOTO_ID_PREFIX } from '../domain/listingRemoteMediaIds';

describe('hydrateListingWizardDraftFromAdListItem', () => {
  it('maps list DTO to draft with remote photos', () => {
    const dto: AdListItemDto = {
      id: 'ad-1',
      title: '0123456789012345',
      status: 'ARCHIVED',
      paidStatus: [],
      categoryId: 'cat-leaf',
      description: '01234567890123456789012345678901234567890',
      price: 1000,
      currency: 'UZS',
      isNegotiable: false,
      isExchange: false,
      isFree: false,
      latitude: 41.3,
      longitude: 69.3,
      city_name: 'Ташкент',
      addressRaw: 'ул. Тест, 1',
      photos: [
        { id: 'ph-1', position: 0, url: 'https://cdn.example/p1.jpg' },
        { id: 'ph-2', position: 1, url: 'https://cdn.example/p2.jpg' },
      ],
    };
    const d = hydrateListingWizardDraftFromAdListItem(dto);
    expect(d.categoryId).toBe('cat-leaf');
    expect(d.photoIds.length).toBe(2);
    expect(d.photoIds[0]).toBe(`${LISTING_REMOTE_PHOTO_ID_PREFIX}ph-1`);
    expect(d.mediaById[d.photoIds[0]!]?.localUri).toBe('https://cdn.example/p1.jpg');
    expect(d.priceAmount).toBe('1000');
  });

  it('uses market-aware KZT fallback when dto currency is missing', () => {
    const d = hydrateListingWizardDraftFromAdListItem(
      {
        id: 'ad-kz',
        title: '0123456789012345',
        status: 'ACTIVE',
        paidStatus: [],
        categoryId: 'cat',
      },
      { market: 'kz' }
    );
    expect(d.priceCurrency).toBe('KZT');
  });

  it('normalizes legacy tenge currency alias to KZT', () => {
    const d = hydrateListingWizardDraftFromAdListItem(
      {
        id: 'ad-kz-alias',
        title: '0123456789012345',
        status: 'ACTIVE',
        paidStatus: [],
        categoryId: 'cat',
        currency: 'tenge',
      },
      { market: 'uz' }
    );
    expect(d.priceCurrency).toBe('KZT');
  });

  it('stores category breadcrumb and id trail from DTO', () => {
    const d = hydrateListingWizardDraftFromAdListItem({
      id: 'ad-meta',
      title: '0123456789012345',
      status: 'ACTIVE',
      paidStatus: [],
      categoryId: 'parent',
      subcategoryId: 'leaf',
      categoryIdTrail: ['p', 'leaf'],
      category: 'Работа / Подработка',
    });
    expect(d.categoryIdTrail).toEqual(['p', 'leaf']);
    expect(d.categoryBreadcrumbLabel).toBe('Работа / Подработка');
    expect(d.categoryId).toBe('leaf');
  });

  it('prefers last id in categoryIdTrail when subcategoryId is missing', () => {
    const d = hydrateListingWizardDraftFromAdListItem({
      id: 'ad-trail',
      title: '0123456789012345',
      status: 'ACTIVE',
      paidStatus: [],
      categoryId: 'parent',
      categoryIdTrail: ['root', 'parent', 'leaf'],
      category: 'Root / Parent / Leaf',
    });
    expect(d.categoryIdTrail).toEqual(['root', 'parent', 'leaf']);
    expect(d.categoryId).toBe('leaf');
  });

  it('prefers subcategory_id over parent category_id for wizard lookup id', () => {
    const normalized = normalizeAdListItemDto({
      id: 'ad-two-level',
      title: '0123456789012345',
      status: 'ACTIVE',
      paid_status: [],
      category_id: 'parent-cat',
      subcategory_id: 'leaf-cat',
      description: '01234567890123456789012345678901234567890',
    });
    expect(normalized).not.toBeNull();
    const d = hydrateListingWizardDraftFromAdListItem(normalized!);
    expect(d.categoryId).toBe('leaf-cat');
  });

  it('hydrates from snake_case list row after normalizeAdListItemDto', () => {
    const normalized = normalizeAdListItemDto({
      id: 'ad-snake',
      title: '0123456789012345',
      status: 'ACTIVE',
      paid_status: [],
      category_id: 'cat-from-api',
      description: '01234567890123456789012345678901234567890',
      latitude: 55.75,
      longitude: 37.61,
      address_raw: 'Москва, улица Тест',
      city_name: 'Москва',
    });
    expect(normalized).not.toBeNull();
    const d = hydrateListingWizardDraftFromAdListItem(normalized!);
    expect(d.categoryId).toBe('cat-from-api');
    expect(d.location.latitude).toBe(55.75);
    expect(d.location.longitude).toBe(37.61);
    expect(d.location.addressLabel).toContain('Москва');
  });
});
