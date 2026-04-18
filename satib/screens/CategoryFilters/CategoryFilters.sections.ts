export type FilterSectionItemId =
  | 'category'
  | 'location'
  | 'price'
  | 'condition'
  | 'diagonal'
  | 'manufacturer'
  | 'model'
  | 'rating'
  | 'exchange';

export type FilterSectionItem = { id: FilterSectionItemId };

export type FilterSection = {
  title: string;
  data: FilterSectionItem[];
};

export const CATEGORY_FILTERS_SECTIONS: FilterSection[] = [
  { title: '', data: [{ id: 'category' }, { id: 'location' }, { id: 'price' }] },
];

