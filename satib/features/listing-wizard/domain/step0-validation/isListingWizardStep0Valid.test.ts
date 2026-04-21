import { initialListingWizardDraft } from '../../model/listingWizardState';
import { mapCategoryTreeDtoToWizardNode } from '../category-tree/categoryTreeWalk';
import { isListingWizardStep0Valid } from './isListingWizardStep0Valid';

const root = mapCategoryTreeDtoToWizardNode({
  id: 'r',
  title: 'R',
  children: [{ id: 'leaf', title: 'Leaf', children: [] }],
});

describe('isListingWizardStep0Valid', () => {
  it('is false when title too short', () => {
    expect(
      isListingWizardStep0Valid(
        {
          ...initialListingWizardDraft,
          title: 'a',
          categoryPath: [{ id: 'leaf', title: 'Leaf' }],
        },
        root,
      ),
    ).toBe(false);
  });

  it('is true when title has minimum allowed length', () => {
    expect(
      isListingWizardStep0Valid(
        {
          ...initialListingWizardDraft,
          title: 'ab',
          categoryPath: [{ id: 'leaf', title: 'Leaf' }],
        },
        root,
      ),
    ).toBe(true);
  });

  it('is false when title too long', () => {
    const long = 'x'.repeat(81);
    expect(
      isListingWizardStep0Valid(
        { ...initialListingWizardDraft, title: long, categoryPath: [{ id: 'leaf', title: 'Leaf' }] },
        root,
      ),
    ).toBe(false);
  });

  it('is false when root is null', () => {
    expect(
      isListingWizardStep0Valid(
        {
          ...initialListingWizardDraft,
          title: '0123456789012345',
          categoryPath: [{ id: 'leaf', title: 'Leaf' }],
        },
        null,
      ),
    ).toBe(false);
  });

  it('is false when path empty', () => {
    expect(isListingWizardStep0Valid({ ...initialListingWizardDraft, title: '0123456789012345', categoryPath: [] }, root)).toBe(
      false,
    );
  });

  it('is true for trim-valid title and leaf path', () => {
    expect(
      isListingWizardStep0Valid(
        {
          ...initialListingWizardDraft,
          title: '  0123456789012345  ',
          categoryPath: [{ id: 'leaf', title: 'Leaf' }],
        },
        root,
      ),
    ).toBe(true);
  });

  it('is false when path does not end at leaf and categoryId does not match', () => {
    const deep = mapCategoryTreeDtoToWizardNode({
      id: 'r',
      title: 'R',
      children: [{ id: 'mid', title: 'Mid', children: [{ id: 'leaf', title: 'L', children: [] }] }],
    });
    expect(
      isListingWizardStep0Valid(
        {
          ...initialListingWizardDraft,
          title: '0123456789012345',
          categoryPath: [{ id: 'mid', title: 'Mid' }],
        },
        deep,
      ),
    ).toBe(false);
  });

  it('is true when path targets an internal node that matches draft.categoryId (edit/republish)', () => {
    const deep = mapCategoryTreeDtoToWizardNode({
      id: 'r',
      title: 'R',
      children: [{ id: 'mid', title: 'Mid', children: [{ id: 'leaf', title: 'L', children: [] }] }],
    });
    expect(
      isListingWizardStep0Valid(
        {
          ...initialListingWizardDraft,
          title: '0123456789012345',
          categoryId: 'mid',
          categoryPath: [{ id: 'mid', title: 'Mid' }],
        },
        deep,
      ),
    ).toBe(true);
  });
});

