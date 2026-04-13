import type { AxiosInstance } from 'axios';

import { createAuthenticatedAxiosClient } from '@/api/http/axiosClient';

import { createFavoritesApi } from './favoritesApi';

jest.mock('@/api/http/axiosClient', () => ({
  createAuthenticatedAxiosClient: jest.fn(),
}));

const postMock = jest.fn();
const getMock = jest.fn();

describe('createFavoritesApi', () => {
  beforeEach(() => {
    postMock.mockReset();
    getMock.mockReset();
    (createAuthenticatedAxiosClient as jest.Mock).mockReturnValue({
      post: postMock,
      get: getMock,
      delete: jest.fn(async () => ({ status: 200, data: { removed: true } })),
    } as unknown as AxiosInstance);
  });

  it('bulkCheck posts /ads/favorites/check body', async () => {
    postMock.mockResolvedValueOnce({ status: 200, data: { favorites: ['a', 'b'] } });
    const api = createFavoritesApi();
    const r = await api.bulkCheck({ ad_ids: ['a', 'c'] });
    expect(r.favorites).toEqual(['a', 'b']);
    expect(postMock).toHaveBeenCalledWith('/ads/favorites/check', { ad_ids: ['a', 'c'] });
  });

  it('check uses bulkCheck with single id', async () => {
    postMock.mockResolvedValueOnce({ status: 200, data: { favorites: ['x'] } });
    const api = createFavoritesApi();
    const r = await api.check('x');
    expect(r.isFavorite).toBe(true);
    expect(postMock).toHaveBeenCalledWith('/ads/favorites/check', { ad_ids: ['x'] });
  });

  it('listFavorites gets /ads/favorites', async () => {
    getMock.mockResolvedValueOnce({ status: 200, data: [{ id: '1', photos: [] }] });
    const api = createFavoritesApi();
    const rows = await api.listFavorites();
    expect(rows).toEqual([{ id: '1', photos: [] }]);
    expect(getMock).toHaveBeenCalledWith('/ads/favorites');
  });
});
