export const filterSummaryResetGroups: Readonly<Record<string, readonly string[]>> = {
  'price:min': ['minPrice', 'maxPrice'],
  'price:max': ['minPrice', 'maxPrice'],
  location: ['selectedLocation', 'locationCountryId', 'locationDistrictId'],
  brand: ['selectedManufacturers', 'selectedModels'],
  model: ['selectedManufacturers', 'selectedModels'],
};
