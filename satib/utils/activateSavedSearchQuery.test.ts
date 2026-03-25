import { activateSavedSearchQuery } from './activateSavedSearchQuery';

jest.mock('@/utils/categoryFiltersApi', () => ({
  categoryFiltersApi: {
    saveLatest: jest.fn(),
  },
}));

describe('activateSavedSearchQuery', () => {
  it('removes then adds query and calls saveLatest when filters object is present', () => {
    const { categoryFiltersApi } = jest.requireMock('@/utils/categoryFiltersApi') as {
      categoryFiltersApi: { saveLatest: jest.Mock };
    };

    const query = {
      query: 'q',
      categoryPath: 'c',
      location: 'Tashkent',
      sortLabel: 's',
      emailEnabled: false,
      filters: {
        category: 'cat',
        location: 'loc',
        price: { min: null, max: null },
        condition: 'any' as const,
        diagonal: [],
        processorManufacturers: [],
        processorModels: [],
        rating: { from: 0, to: 10 },
        exchangeEnabled: false,
        mapSource: 'list' as const,
        mapPoint: null,
      },
    };

    const removeSearchQuery = jest.fn();
    const addSearchQuery = jest.fn();

    activateSavedSearchQuery(query, { removeSearchQuery, addSearchQuery });

    expect(removeSearchQuery).toHaveBeenCalledWith(query);
    expect(addSearchQuery).toHaveBeenCalledWith(query);
    expect(categoryFiltersApi.saveLatest).toHaveBeenCalledWith(query);
  });

  it('does not call saveLatest for plain string queries', () => {
    const { categoryFiltersApi } = jest.requireMock('@/utils/categoryFiltersApi') as {
      categoryFiltersApi: { saveLatest: jest.Mock };
    };

    const removeSearchQuery = jest.fn();
    const addSearchQuery = jest.fn();

    activateSavedSearchQuery('plain string', { removeSearchQuery, addSearchQuery });

    expect(removeSearchQuery).toHaveBeenCalledWith('plain string');
    expect(addSearchQuery).toHaveBeenCalledWith('plain string');
    expect(categoryFiltersApi.saveLatest).not.toHaveBeenCalled();
  });
});
