import type { ListingWizardAction } from './listingWizardActions';
import { initialListingWizardState, listingWizardReducer } from './listingWizardReducer';

function reduce(actions: ListingWizardAction[]) {
  return actions.reduce((s, a) => listingWizardReducer(s, a), initialListingWizardState);
}

describe('listingWizardReducer', () => {
  it('starts at step 0 with empty draft', () => {
    expect(initialListingWizardState.stepIndex).toBe(0);
    expect(initialListingWizardState.draft.title).toBe('');
    expect(initialListingWizardState.draft.photoUris).toEqual([]);
  });

  it('WIZARD_NEXT / WIZARD_BACK move within 0..6', () => {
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
    expect(s.stepIndex).toBe(6);
    s = listingWizardReducer(s, { type: 'WIZARD_BACK' });
    expect(s.stepIndex).toBe(5);
    s = listingWizardReducer(s, { type: 'WIZARD_GO_STEP', index: 0 });
    expect(s.stepIndex).toBe(0);
    s = listingWizardReducer(s, { type: 'WIZARD_GO_STEP', index: 99 });
    expect(s.stepIndex).toBe(6);
  });

  it('updates draft fields', () => {
    const s = reduce([
      { type: 'DRAFT_SET_TITLE', title: 'Phone' },
      { type: 'DRAFT_SET_CATEGORY', categoryId: 'cat-1' },
      { type: 'DRAFT_SET_SUBCATEGORY', subcategoryId: 'sub-1' },
      { type: 'DRAFT_SET_LOCATION', location: { latitude: 41.3, longitude: 69.24, addressLabel: 'Tashkent' } },
      { type: 'DRAFT_SET_CHARACTERISTIC', key: 'brand', value: 'Apple' },
      { type: 'DRAFT_ADD_PHOTO', uri: 'file:///a.jpg' },
      { type: 'DRAFT_SET_DESCRIPTION', description: 'Good' },
      { type: 'DRAFT_SET_PRICE_AMOUNT', priceAmount: '100000' },
      { type: 'DRAFT_SET_OPTION', key: 'negotiable', value: true },
      { type: 'DRAFT_SET_CONTACT_PHONE', contactPhone: '+99890' },
    ]);
    expect(s.draft.title).toBe('Phone');
    expect(s.draft.categoryId).toBe('cat-1');
    expect(s.draft.subcategoryId).toBe('sub-1');
    expect(s.draft.location.latitude).toBe(41.3);
    expect(s.draft.characteristics.brand).toBe('Apple');
    expect(s.draft.photoUris).toEqual(['file:///a.jpg']);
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
      payload: { title: 'Hydrated', photoUris: ['u1'] },
    });
    expect(s.stepIndex).toBe(3);
    expect(s.draft.title).toBe('Hydrated');
    expect(s.draft.photoUris).toEqual(['u1']);
  });

  it('WIZARD_BACK at step 0 stays at 0', () => {
    const s = listingWizardReducer(initialListingWizardState, { type: 'WIZARD_BACK' });
    expect(s.stepIndex).toBe(0);
  });

  it('DRAFT_CLEAR_CHARACTERISTICS clears map', () => {
    const s = reduce([{ type: 'DRAFT_SET_CHARACTERISTIC', key: 'k', value: 'v' }, { type: 'DRAFT_CLEAR_CHARACTERISTICS' }]);
    expect(s.draft.characteristics).toEqual({});
  });

  it('DRAFT_REMOVE_PHOTO and DRAFT_SET_PHOTOS', () => {
    let s = reduce([
      { type: 'DRAFT_ADD_PHOTO', uri: 'a' },
      { type: 'DRAFT_ADD_PHOTO', uri: 'b' },
      { type: 'DRAFT_REMOVE_PHOTO', index: 0 },
    ]);
    expect(s.draft.photoUris).toEqual(['b']);
    s = listingWizardReducer(s, { type: 'DRAFT_SET_PHOTOS', uris: ['x', 'y'] });
    expect(s.draft.photoUris).toEqual(['x', 'y']);
  });

  it('WIZARD_GO_STEP clamps negative index to 0', () => {
    const s = listingWizardReducer(initialListingWizardState, { type: 'WIZARD_GO_STEP', index: -3 });
    expect(s.stepIndex).toBe(0);
  });
});
