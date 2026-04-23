import { initialListingWizardDraft } from '../../model/listingWizardState';
import { mapCategoryTreeDtoToWizardNode } from '../category-tree/categoryTreeWalk';
import { isListingWizardStep0Valid } from './isListingWizardStep0Valid';

const root = mapCategoryTreeDtoToWizardNode({
  id: 'r',
  title: 'R',
  children: [{ id: 'leaf', title: 'Leaf', children: [] }],
});

describe('isListingWizardStep0Valid', () => {
  it('is true for leaf path regardless of title (title заполняется не обязателен для «Далее»)', () => {
    expect(
      isListingWizardStep0Valid(
        {
          ...initialListingWizardDraft,
          title: '',
          categoryPath: [{ id: 'leaf', title: 'Leaf' }],
        },
        root,
      ),
    ).toBe(true);
  });

  it('is false when root is null', () => {
    expect(
      isListingWizardStep0Valid(
        {
          ...initialListingWizardDraft,
          title: '',
          categoryPath: [{ id: 'leaf', title: 'Leaf' }],
        },
        null,
      ),
    ).toBe(false);
  });

  it('is false when path empty', () => {
    expect(isListingWizardStep0Valid({ ...initialListingWizardDraft, title: '', categoryPath: [] }, root)).toBe(
      false,
    );
  });

  it('is true for trim-agnostic leaf path (лист валиден)', () => {
    expect(
      isListingWizardStep0Valid(
        {
          ...initialListingWizardDraft,
          title: '  x  ',
          categoryPath: [{ id: 'leaf', title: 'Leaf' }],
        },
        root,
      ),
    ).toBe(true);
  });

  it('is false when path does not end at leaf and single-segment toleration is off (нужен второй модал — лист)', () => {
    const deep = mapCategoryTreeDtoToWizardNode({
      id: 'r',
      title: 'R',
      children: [{ id: 'mid', title: 'Mid', children: [{ id: 'leaf', title: 'L', children: [] }] }],
    });
    expect(
      isListingWizardStep0Valid(
        {
          ...initialListingWizardDraft,
          title: '',
          categoryPath: [{ id: 'mid', title: 'Mid' }],
        },
        deep,
      ),
    ).toBe(false);
  });

  it('is true when path targets an internal node that matches draft.categoryId (edit/republish toleration)', () => {
    const deep = mapCategoryTreeDtoToWizardNode({
      id: 'r',
      title: 'R',
      children: [{ id: 'mid', title: 'Mid', children: [{ id: 'leaf', title: 'L', children: [] }] }],
    });
    expect(
      isListingWizardStep0Valid(
        {
          ...initialListingWizardDraft,
          title: '',
          categoryId: 'mid',
          categoryPath: [{ id: 'mid', title: 'Mid' }],
        },
        deep,
        { tolerateStep0SingleSegmentNonLeaf: true },
      ),
    ).toBe(true);
  });
});
