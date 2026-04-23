import type { CategoryAttrDto } from '@/api/categories/categoriesApi';

import { listingWizardCanGoToStep } from './listingWizardCanGoToStep';
import type { ListingWizardDraft } from '../../model/listingWizardState';

const ROOT = {
  id: 'root',
  name: 'Root',
  children: [{ id: 'a', name: 'A', children: [{ id: 'a1', name: 'A1', children: [] }] }],
};

function makeDraft(partial: Partial<ListingWizardDraft> = {}): ListingWizardDraft {
  return {
    title: 'valid title long enough',
    categoryPath: [
      { id: 'a', title: 'A' },
      { id: 'a1', title: 'A1' },
    ],
    categoryId: 'a1',
    subcategoryId: 'a1',
    categoryIdTrail: null,
    categoryBreadcrumbLabel: null,
    location: { latitude: 1, longitude: 2, addressLabel: 'x' },
    characteristics: {},
    photoIds: ['p1', 'p2', 'p3'],
    videoIds: [],
    mediaById: {
      p1: { id: 'p1', kind: 'photo', localUri: '1', meta: { kind: 'photo', uri: '1' } },
      p2: { id: 'p2', kind: 'photo', localUri: '2', meta: { kind: 'photo', uri: '2' } },
      p3: { id: 'p3', kind: 'photo', localUri: '3', meta: { kind: 'photo', uri: '3' } },
    },
    description: 'a'.repeat(5),
    priceAmount: '',
    priceCurrency: 'UZS',
    options: { exchangePossible: false, deliveryAvailable: false, negotiable: false },
    contacts: {
      type: 'private',
      name: 'Viktor',
      email: '',
      realtyHelpEnabled: false,
      phone: { countryId: 'uz', nationalDigits: '901234567' },
    },
    contactPhone: '',
    ...partial,
  };
}

describe('listingWizardCanGoToStep', () => {
  it('allows going back regardless of validation', () => {
    const d = makeDraft({ title: '' });
    expect(
      listingWizardCanGoToStep({
        fromIndex: 3,
        toIndex: 2,
        draft: d,
        categoryTreeRoot: null,
        step2: { status: 'loading' },
        minPhotos: 3,
      }),
    ).toEqual({ allowed: true });
  });

  it('blocks to step 1 when step0 invalid', () => {
    const d = makeDraft({ categoryPath: [], categoryId: null, subcategoryId: null });
    expect(
      listingWizardCanGoToStep({
        fromIndex: 0,
        toIndex: 1,
        draft: d,
        categoryTreeRoot: ROOT as any,
        step2: { status: 'ready', schema: [] },
        minPhotos: 3,
      }),
    ).toEqual({ allowed: false, blockedStep: 0, reason: 'step0_invalid' });
  });

  it('blocks to step 2 when step1 invalid', () => {
    const d = makeDraft({ location: { latitude: 0, longitude: 0, addressLabel: '' } });
    expect(
      listingWizardCanGoToStep({
        fromIndex: 1,
        toIndex: 2,
        draft: d,
        categoryTreeRoot: ROOT as any,
        step2: { status: 'ready', schema: [] },
        minPhotos: 3,
      }),
    ).toEqual({ allowed: false, blockedStep: 1, reason: 'step1_invalid' });
  });

  it('blocks to step 3 when step2 gate is loading/error', () => {
    const d = makeDraft();
    expect(
      listingWizardCanGoToStep({
        fromIndex: 2,
        toIndex: 3,
        draft: d,
        categoryTreeRoot: ROOT as any,
        step2: { status: 'loading' },
        minPhotos: 3,
      }),
    ).toEqual({ allowed: false, blockedStep: 2, reason: 'step2_loading' });

    expect(
      listingWizardCanGoToStep({
        fromIndex: 2,
        toIndex: 3,
        draft: d,
        categoryTreeRoot: ROOT as any,
        step2: { status: 'error' },
        minPhotos: 3,
      }),
    ).toEqual({ allowed: false, blockedStep: 2, reason: 'step2_error' });
  });

  it('blocks to step 3 when required step2 attr missing', () => {
    const schema: CategoryAttrDto[] = [
      { code: 'brand', type: 'select', title: { ru: 'B' }, is_required: true, options: [] } as any,
    ];
    const d = makeDraft({ characteristics: {} });
    expect(
      listingWizardCanGoToStep({
        fromIndex: 2,
        toIndex: 3,
        draft: d,
        categoryTreeRoot: ROOT as any,
        step2: { status: 'ready', schema },
        minPhotos: 3,
      }),
    ).toEqual({ allowed: false, blockedStep: 2, reason: 'step2_invalid' });
  });

  it('blocks to step 4 when step3 invalid', () => {
    const d = makeDraft({ photoIds: ['p1'] });
    expect(
      listingWizardCanGoToStep({
        fromIndex: 3,
        toIndex: 4,
        draft: d,
        categoryTreeRoot: ROOT as any,
        step2: { status: 'ready', schema: [] },
        minPhotos: 3,
      }),
    ).toEqual({ allowed: false, blockedStep: 3, reason: 'step3_invalid' });
  });

  it('blocks to step 5 when step4 invalid', () => {
    const d = makeDraft({ description: 'abcd' });
    expect(
      listingWizardCanGoToStep({
        fromIndex: 4,
        toIndex: 5,
        draft: d,
        categoryTreeRoot: ROOT as any,
        step2: { status: 'ready', schema: [] },
        minPhotos: 3,
      }),
    ).toEqual({ allowed: false, blockedStep: 4, reason: 'step4_invalid' });
  });
});

