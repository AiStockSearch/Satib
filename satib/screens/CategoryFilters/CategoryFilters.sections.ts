import type { DynamicFieldSchema } from '@/screens/CategoryFilters/domain/dynamicAttributesSchema';

export type FilterSectionItemId =
  | 'category'
  | 'location'
  | 'price'
  | 'condition'
  | 'diagonal'
  | 'manufacturer'
  | 'model'
  | 'rating'
  | 'exchange'
  | `dynamic:${string}`;

export type FilterSectionItem = { id: FilterSectionItemId };

export type FilterSection = {
  title: string;
  data: FilterSectionItem[];
};

const BASE_CATEGORY_FILTERS_SECTIONS: FilterSection[] = [
  { title: '', data: [{ id: 'category' }, { id: 'location' }, { id: 'price' }] },
];

export function buildCategoryFilterSections(input: {
  dynamicSchema: DynamicFieldSchema[];
}): FilterSection[] {
  if (input.dynamicSchema.length === 0) {
    return BASE_CATEGORY_FILTERS_SECTIONS;
  }

  return [
    {
      title: '',
      data: [
        ...BASE_CATEGORY_FILTERS_SECTIONS[0].data,
        ...input.dynamicSchema.map((field) => ({ id: `dynamic:${field.key}` as const })),
      ],
    },
  ];
}

export const CATEGORY_FILTERS_SECTIONS: FilterSection[] = buildCategoryFilterSections({
  dynamicSchema: [],
});

