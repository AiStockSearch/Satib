/* eslint-disable lingui/no-unlocalized-strings */
import { act, renderHook } from '@testing-library/react-native';

import { adsApi } from '@/api/ads';
import type { AdListItemDto } from '@/api/ads/ads.types';

import { useAdvertisementMyAdsPagination } from '../useAdvertisementMyAdsPagination';

jest.mock('@/api/ads', () => {
  const actual = jest.requireActual('@/api/ads');
  return {
    ...actual,
    adsApi: {
      getMyAds: jest.fn(),
    },
  };
});

const mockGetMyAds = adsApi.getMyAds as unknown as jest.Mock;

function buildDto(id: string, overrides: Partial<AdListItemDto> = {}): AdListItemDto {
  return {
    id,
    title: `Ad ${id}`,
    status: 'ACTIVE',
    paidStatus: [],
    previewUrl: null,
    views: 0,
    price: 100,
    currency: 'UZS',
    createdAt: new Date().toISOString(),
    photos: [],
    ...overrides,
  };
}

describe('useAdvertisementMyAdsPagination (remote)', () => {
  const prevEnv = process.env.NODE_ENV;

  beforeEach(() => {
    process.env.NODE_ENV = 'development';
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-03-27T00:00:00.000Z'));
    mockGetMyAds.mockReset();
  });

  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.useRealTimers();
    process.env.NODE_ENV = prevEnv;
  });

  it('calls adsApi.getMyAds with status/search/page/limit', async () => {
    mockGetMyAds.mockResolvedValueOnce({
      data: [buildDto('1')],
      page: 1,
      perPage: 10,
      total: 1,
    });

    const { rerender } = renderHook(
      (props: unknown) => {
        const { statusId, q } = props as {
          statusId: 'all' | 'active' | 'draft' | 'moderation' | 'archive' | 'rejected' | 'blocked';
          q: string;
        };
        return useAdvertisementMyAdsPagination({
          fullCatalogFallback: [],
          selectedSortKey: 'new',
          selectedStatusId: statusId,
          searchQuery: q,
        });
      },
      { initialProps: { statusId: 'moderation' as const, q: 'iphone' } }
    );

    await act(async () => {
      // allow effect + promise chain to flush
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(mockGetMyAds).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 1,
        limit: 10,
        status: 'PENDING_MODERATION',
        search: 'iphone',
      })
    );

    mockGetMyAds.mockResolvedValueOnce({
      data: [buildDto('2', { status: 'ARCHIVED' })],
      page: 1,
      perPage: 10,
      total: 1,
    });

    act(() => {
      rerender({ statusId: 'archive' as const, q: 'iphone' });
    });

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(mockGetMyAds).toHaveBeenLastCalledWith(
      expect.objectContaining({
        page: 1,
        limit: 10,
        status: 'ARCHIVED',
        search: 'iphone',
      })
    );
  });

  it('passes search query to backend for /ads/my (example: "велосипед")', async () => {
    mockGetMyAds.mockResolvedValueOnce({
      data: [buildDto('1')],
      page: 1,
      perPage: 10,
      total: 1,
    });

    renderHook(() =>
      useAdvertisementMyAdsPagination({
        fullCatalogFallback: [],
        selectedSortKey: 'new',
        selectedStatusId: 'all',
        searchQuery: 'велосипед',
      })
    );

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(mockGetMyAds).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 1,
        limit: 10,
        search: 'велосипед',
      })
    );
  });

  it('sends deterministic defaults for selectedSortKey=default + selectedStatus=active', async () => {
    mockGetMyAds.mockResolvedValueOnce({
      data: [buildDto('1')],
      page: 1,
      perPage: 10,
      total: 1,
    });

    renderHook(() =>
      useAdvertisementMyAdsPagination({
        fullCatalogFallback: [],
        selectedSortKey: 'default',
        selectedStatusId: 'active',
        searchQuery: '',
      })
    );

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    const payload = mockGetMyAds.mock.calls[0]?.[0] as Record<string, unknown> | undefined;
    expect(payload).toBeDefined();
    expect(payload).toMatchObject({ page: 1, limit: 10, sort: 'date_desc', status: 'ACTIVE' });
  });

  it('loads next page into list state on load more (cancelLoadMore ends spinner)', async () => {
    mockGetMyAds.mockImplementation(async (params: { page?: number }) => {
      const page = params.page ?? 1;
      if (page === 1) {
        return {
          data: [buildDto('1')],
          page: 1,
          perPage: 10,
          total: 25,
        };
      }
      if (page === 2) {
        return {
          data: [buildDto('2')],
          page: 2,
          perPage: 10,
          total: 25,
        };
      }
      return { data: [], page: 1, perPage: 10, total: 25 };
    });

    const { result } = renderHook(() =>
      useAdvertisementMyAdsPagination({
        fullCatalogFallback: [],
        selectedSortKey: 'new',
        selectedStatusId: 'all',
        searchQuery: '',
      })
    );

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    const cancelLoadMore = jest.fn();
    result.current.listRef.current = { appendItems: jest.fn(), cancelLoadMore, getFlatList: () => null } as any;

    act(() => {
      result.current.onListLoadMore();
    });

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(mockGetMyAds).toHaveBeenCalledWith(expect.objectContaining({ page: 2, limit: 10 }));
    expect(result.current.items.map((x) => x.id)).toEqual(['1', '2']);
    expect(cancelLoadMore).toHaveBeenCalled();
  });

  it('maps 401 to user-friendly error text', async () => {
    mockGetMyAds.mockRejectedValueOnce({ response: { status: 401, data: { statusCode: 401, message: 'Unauthorized' } } });

    const { result } = renderHook(() =>
      useAdvertisementMyAdsPagination({
        fullCatalogFallback: [],
        selectedSortKey: 'new',
        selectedStatusId: 'all',
        searchQuery: '',
      })
    );

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(result.current.errorText).toBe('Чтобы увидеть объявления, нужно войти в аккаунт.');
  });

  it('builds active status text from paidStatus.activeUntil', async () => {
    mockGetMyAds.mockResolvedValueOnce({
      data: [
        buildDto('1', {
          status: 'ACTIVE',
          paidStatus: [
            {
              id: 'ps-1',
              code: 'TOP',
              activeFrom: '2026-03-20T00:00:00.000Z',
              activeUntil: '2026-04-09T00:00:00.000Z',
              autoRenew: false,
              status: 'ACTIVE',
            },
          ],
        }),
      ],
      page: 1,
      perPage: 10,
      total: 1,
    });

    const { result } = renderHook(() =>
      useAdvertisementMyAdsPagination({
        fullCatalogFallback: [],
        selectedSortKey: 'new',
        selectedStatusId: 'all',
        searchQuery: '',
      })
    );

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(result.current.items[0]?.statusText).toBe('Активно еще 13 дней');
  });

  it('with-photo filter autoloads next page when first page has no photos', async () => {
    mockGetMyAds
      .mockResolvedValueOnce({
        data: [buildDto('1', { previewUrl: null, photos: [] })],
        page: 1,
        perPage: 10,
        total: 25,
      })
      .mockResolvedValueOnce({
        data: [buildDto('2', { previewUrl: 'https://x/y.jpg' })],
        page: 2,
        perPage: 10,
        total: 25,
      });

    const { result } = renderHook(() =>
      useAdvertisementMyAdsPagination({
        fullCatalogFallback: [],
        selectedSortKey: 'with-photo',
        selectedStatusId: 'all',
        searchQuery: '',
      })
    );

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });

    // Первый заход: page1 + автодогрузка page2 при пустом фильтре «с фото»; затем может уйти фоновый refresh.
    expect(mockGetMyAds.mock.calls.length).toBeGreaterThanOrEqual(2);
    expect(result.current.items.length).toBe(1);
    expect(result.current.items[0]?.hasPhoto).toBe(true);
  });
});

