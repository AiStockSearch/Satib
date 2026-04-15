import type { ListingWizardAction } from './listingWizardActions';
import { initialListingWizardState, listingWizardReducer } from './listingWizardReducer';
import { LISTING_WIZARD_STEP_COUNT } from './listingWizardState';
import { createLocalMediaItem } from './localMediaItem';

function reduce(actions: ListingWizardAction[]) {
  return actions.reduce((s, a) => listingWizardReducer(s, a), initialListingWizardState);
}

describe('listingWizardReducer', () => {
  it('starts at step 0 with empty draft', () => {
    expect(initialListingWizardState.stepIndex).toBe(0);
    expect(initialListingWizardState.draft.title).toBe('');
    expect(initialListingWizardState.draft.photoIds).toEqual([]);
    expect(initialListingWizardState.draft.videoIds).toEqual([]);
  });

  it('WIZARD_NEXT / WIZARD_BACK move within step range', () => {
    const maxStep = LISTING_WIZARD_STEP_COUNT - 1;
    let s = initialListingWizardState;
    s = listingWizardReducer(s, { type: 'WIZARD_NEXT' });
    expect(s.stepIndex).toBe(1);
    s = listingWizardReducer(s, { type: 'WIZARD_NEXT' });
    s = listingWizardReducer(s, { type: 'WIZARD_NEXT' });
    s = listingWizardReducer(s, { type: 'WIZARD_NEXT' });
    s = listingWizardReducer(s, { type: 'WIZARD_NEXT' });
    s = listingWizardReducer(s, { type: 'WIZARD_NEXT' });
    expect(s.stepIndex).toBe(6);
    s = listingWizardReducer(s, { type: 'WIZARD_NEXT' });
    expect(s.stepIndex).toBe(7);
    s = listingWizardReducer(s, { type: 'WIZARD_NEXT' });
    expect(s.stepIndex).toBe(maxStep);
    s = listingWizardReducer(s, { type: 'WIZARD_BACK' });
    expect(s.stepIndex).toBe(6);
    s = listingWizardReducer(s, { type: 'WIZARD_GO_STEP', index: 0 });
    expect(s.stepIndex).toBe(0);
    s = listingWizardReducer(s, { type: 'WIZARD_GO_STEP', index: 99 });
    expect(s.stepIndex).toBe(maxStep);
  });

  it('updates draft fields', () => {
    const p1 = createLocalMediaItem({ kind: 'photo', localUri: 'file:///a.jpg', meta: { kind: 'photo', uri: 'file:///a.jpg' } });
    const v1 = createLocalMediaItem({ kind: 'video', localUri: 'file:///v.mp4', meta: { kind: 'video', uri: 'file:///v.mp4' } });
    const s = reduce([
      { type: 'DRAFT_SET_TITLE', title: 'Phone' },
      { type: 'DRAFT_SET_CATEGORY', categoryId: 'cat-1' },
      { type: 'DRAFT_SET_SUBCATEGORY', subcategoryId: 'sub-1' },
      { type: 'DRAFT_SET_LOCATION', location: { latitude: 41.3, longitude: 69.24, addressLabel: 'Tashkent' } },
      { type: 'DRAFT_SET_CHARACTERISTIC', key: 'brand', value: 'Apple' },
      { type: 'DRAFT_ADD_MEDIA_ITEMS', items: [p1] },
      { type: 'DRAFT_ADD_MEDIA_ITEM', item: v1 },
      { type: 'DRAFT_SET_DESCRIPTION', description: 'Good' },
      { type: 'DRAFT_SET_PRICE_AMOUNT', priceAmount: '100000' },
      { type: 'DRAFT_SET_PRICE_CURRENCY', priceCurrency: 'USD' },
      { type: 'DRAFT_SET_OPTION', key: 'negotiable', value: true },
      { type: 'DRAFT_SET_CONTACT_PHONE', contactPhone: '+99890' },
    ]);
    expect(s.draft.title).toBe('Phone');
    expect(s.draft.categoryId).toBe('cat-1');
    expect(s.draft.subcategoryId).toBe('sub-1');
    expect(s.draft.location.latitude).toBe(41.3);
    expect(s.draft.characteristics.brand).toBe('Apple');
    expect(s.draft.photoIds).toEqual([p1.id]);
    expect(s.draft.videoIds).toEqual([v1.id]);
    expect(s.draft.priceCurrency).toBe('USD');
    expect(s.draft.options.negotiable).toBe(true);
  });

  it('changing category clears subcategory and characteristics', () => {
    const s = reduce([
      { type: 'DRAFT_SET_CATEGORY', categoryId: 'a' },
      { type: 'DRAFT_SET_SUBCATEGORY', subcategoryId: 's' },
      { type: 'DRAFT_SET_CHARACTERISTIC', key: 'x', value: 'y' },
      { type: 'DRAFT_SET_CATEGORY', categoryId: 'b' },
    ]);
    expect(s.draft.categoryId).toBe('b');
    expect(s.draft.subcategoryId).toBeNull();
    expect(s.draft.characteristics).toEqual({});
  });

  it('supports union values for characteristics', () => {
    const s = reduce([
      { type: 'DRAFT_SET_CHARACTERISTIC', key: 'brand', value: 'apple' },
      { type: 'DRAFT_SET_CHARACTERISTIC', key: 'colors', value: ['black', 'white'] },
      { type: 'DRAFT_SET_CHARACTERISTIC', key: 'used', value: true },
    ]);
    expect(s.draft.characteristics.brand).toBe('apple');
    expect(s.draft.characteristics.colors).toEqual(['black', 'white']);
    expect(s.draft.characteristics.used).toBe(true);
  });

  it('WIZARD_RESET restores initial', () => {
    const s = listingWizardReducer(
      reduce([{ type: 'DRAFT_SET_TITLE', title: 'X' }, { type: 'WIZARD_NEXT' }]),
      { type: 'WIZARD_RESET' },
    );
    expect(s).toEqual(initialListingWizardState);
  });

  it('WIZARD_HYDRATE merges draft and optional step', () => {
    const s = listingWizardReducer(initialListingWizardState, {
      type: 'WIZARD_HYDRATE',
      stepIndex: 3,
      payload: { title: 'Hydrated' },
    });
    expect(s.stepIndex).toBe(3);
    expect(s.draft.title).toBe('Hydrated');
  });

  it('WIZARD_BACK at step 0 stays at 0', () => {
    const s = listingWizardReducer(initialListingWizardState, { type: 'WIZARD_BACK' });
    expect(s.stepIndex).toBe(0);
  });

  it('DRAFT_CLEAR_CHARACTERISTICS clears map', () => {
    const s = reduce([{ type: 'DRAFT_SET_CHARACTERISTIC', key: 'k', value: 'v' }, { type: 'DRAFT_CLEAR_CHARACTERISTICS' }]);
    expect(s.draft.characteristics).toEqual({});
  });

  it('DRAFT_REMOVE_PHOTO_ID and DRAFT_SET_PHOTO_IDS', () => {
    const a = createLocalMediaItem({ kind: 'photo', localUri: 'a', meta: { kind: 'photo', uri: 'a' } });
    const b = createLocalMediaItem({ kind: 'photo', localUri: 'b', meta: { kind: 'photo', uri: 'b' } });
    let s = reduce([{ type: 'DRAFT_ADD_MEDIA_ITEMS', items: [a, b] }, { type: 'DRAFT_REMOVE_PHOTO_ID', id: a.id }]);
    expect(s.draft.photoIds).toEqual([b.id]);
    expect(s.draft.mediaById[a.id]).toBeUndefined();
    s = listingWizardReducer(s, { type: 'DRAFT_SET_PHOTO_IDS', ids: [b.id] });
    expect(s.draft.photoIds).toEqual([b.id]);
  });

  it('WIZARD_GO_STEP clamps negative index to 0', () => {
    const s = listingWizardReducer(initialListingWizardState, { type: 'WIZARD_GO_STEP', index: -3 });
    expect(s.stepIndex).toBe(0);
  });

  it('DRAFT_SET_CATEGORY_PATH sets path, clears characteristics, applies shim ids', () => {
    const s = reduce([
      { type: 'DRAFT_SET_CHARACTERISTIC', key: 'k', value: 'v' },
      {
        type: 'DRAFT_SET_CATEGORY_PATH',
        path: [
          { id: 'c1', title: 'C1' },
          { id: 'c2', title: 'C2' },
        ],
      },
    ]);
    expect(s.draft.categoryPath).toEqual([
      { id: 'c1', title: 'C1' },
      { id: 'c2', title: 'C2' },
    ]);
    expect(s.draft.categoryId).toBe('c1');
    expect(s.draft.subcategoryId).toBe('c2');
    expect(s.draft.characteristics).toEqual({});
  });

  it('changing path prefix clears characteristics (A-S0-2 style)', () => {
    const s1 = reduce([
      {
        type: 'DRAFT_SET_CATEGORY_PATH',
        path: [
          { id: 'a', title: 'A' },
          { id: 'leaf1', title: 'L1' },
        ],
      },
      { type: 'DRAFT_SET_CHARACTERISTIC', key: 'x', value: 'y' },
    ]);
    expect(s1.draft.characteristics.x).toBe('y');
    const s2 = listingWizardReducer(s1, {
      type: 'DRAFT_SET_CATEGORY_PATH',
      path: [
        { id: 'a', title: 'A' },
        { id: 'leaf2', title: 'L2' },
      ],
    });
    expect(s2.draft.characteristics).toEqual({});
    expect(s2.draft.categoryPath[1]?.id).toBe('leaf2');
  });

  it('DRAFT_SET_CATEGORY_PATH sets subcategoryId to leaf for depth 3 and clears republish hints', () => {
    const s = reduce([
      {
        type: 'WIZARD_HYDRATE',
        payload: {
          categoryIdTrail: ['x'],
          categoryBreadcrumbLabel: 'hint',
        },
      },
      {
        type: 'DRAFT_SET_CATEGORY_PATH',
        path: [
          { id: 'a', title: 'A' },
          { id: 'b', title: 'B' },
          { id: 'c', title: 'C' },
        ],
      },
    ]);
    expect(s.draft.categoryId).toBe('a');
    expect(s.draft.subcategoryId).toBe('c');
    expect(s.draft.categoryIdTrail).toBeNull();
    expect(s.draft.categoryBreadcrumbLabel).toBeNull();
  });
});
