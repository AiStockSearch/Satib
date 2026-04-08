import { mapCategoryTreeDtoToWizardNode } from '@/features/listing-wizard';
import type { ListingWizardDraft } from '@/features/listing-wizard';

import { resolveRepublishCategoryPath } from '../domain/resolve-republish-category-path/resolveRepublishCategoryPath';

describe('resolveRepublishCategoryPath', () => {
  const tree = mapCategoryTreeDtoToWizardNode({
    id: 'root',
    title: 'Root',
    children: [
      {
        id: 'work',
        title: 'Работа',
        children: [
          {
            id: 'vac',
            title: 'Вакансии',
            children: [{ id: 'remote', title: 'Удалённая', children: [] }],
          },
        ],
      },
    ],
  });

  const base: ListingWizardDraft = {
    title: '',
    categoryPath: [],
    categoryId: null,
    subcategoryId: null,
    categoryIdTrail: null,
    categoryBreadcrumbLabel: null,
    location: { latitude: null, longitude: null, addressLabel: '' },
    characteristics: {},
    photoIds: [],
    videoIds: [],
    mediaById: {},
    description: '',
    priceAmount: '',
    options: { exchangePossible: false, deliveryAvailable: false, negotiable: false },
    contacts: {
      type: 'private',
      name: '',
      email: '',
      realtyHelpEnabled: false,
      phone: { countryId: 'uz', nationalDigits: '' },
    },
    contactPhone: '',
  };

  it('prefers id trail over parent-only categoryId', () => {
    const path = resolveRepublishCategoryPath(tree, {
      ...base,
      categoryId: 'work',
      categoryIdTrail: ['work', 'vac', 'remote'],
    });
    expect(path?.map((s) => s.id)).toEqual(['work', 'vac', 'remote']);
  });

  it('uses breadcrumb titles when only parent id is known', () => {
    const path = resolveRepublishCategoryPath(tree, {
      ...base,
      categoryId: 'work',
      categoryBreadcrumbLabel: 'Работа / Вакансии / Удалённая',
    });
    expect(path?.map((s) => s.id)).toEqual(['work', 'vac', 'remote']);
  });
});
