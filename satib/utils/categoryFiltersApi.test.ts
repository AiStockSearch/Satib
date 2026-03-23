import type { NormalizedSearchQuery } from '@/utils/searchFilters';
import { createCategoryFiltersApi } from '@/utils/categoryFiltersApi';

function createQuery(): NormalizedSearchQuery {
  return {
    query: 'Моноблоки',
    categoryPath: 'Моноблоки',
    location: 'Ташкент',
    sortLabel: 'Фильтры',
    emailEnabled: false,
    filters: {
      category: 'Моноблоки',
      location: 'Ташкент',
      price: { min: null, max: null },
      condition: 'any',
      diagonal: ['21.5"'],
      processorManufacturers: [],
      processorModels: [],
      rating: { from: 0, to: 10 },
      exchangeEnabled: false,
      mapSource: 'list',
      mapPoint: null,
    },
  };
}

describe('categoryFiltersApi', () => {
  it('returns null when base url is not configured', async () => {
    const fetchMock = jest.fn();
    const api = createCategoryFiltersApi({ baseUrl: null, authenticatedFetch: fetchMock });
    await expect(api.loadLatest()).resolves.toBeNull();
    await expect(api.saveLatest(createQuery())).resolves.toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('loads normalized query from response', async () => {
    const query = createQuery();
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ query }),
    });
    const api = createCategoryFiltersApi({
      baseUrl: 'https://example.com',
      authenticatedFetch: fetchMock,
    });

    await expect(api.loadLatest()).resolves.toEqual(query);
  });

  it('saves latest query with POST', async () => {
    const query = createQuery();
    const fetchMock = jest.fn().mockResolvedValue({ ok: true });
    const api = createCategoryFiltersApi({
      baseUrl: 'https://example.com',
      authenticatedFetch: fetchMock,
    });

    await expect(api.saveLatest(query)).resolves.toBe(true);
    expect(fetchMock).toHaveBeenCalledWith(
      'https://example.com/api/v1/search/filters/latest',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      }),
    );
  });
});
