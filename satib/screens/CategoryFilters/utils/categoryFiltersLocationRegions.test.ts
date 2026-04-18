import {
  inferCountryLabelFromCompoundLocationLine,
  stripCountryPrefixFromDistrictLine,
} from './categoryFiltersLocationRegions';

describe('categoryFiltersLocationRegions display helpers', () => {
  it('inferCountryLabelFromCompoundLocationLine reads first segment', () => {
    expect(inferCountryLabelFromCompoundLocationLine('Узбекистан, Андижан')).toBe('Узбекистан');
    expect(inferCountryLabelFromCompoundLocationLine('Андижан')).toBeUndefined();
  });

  it('stripCountryPrefixFromDistrictLine removes country prefix', () => {
    expect(stripCountryPrefixFromDistrictLine('uz', 'Узбекистан, Андижан')).toBe('Андижан');
    expect(stripCountryPrefixFromDistrictLine('uz', 'Андижан')).toBe('Андижан');
  });
});
