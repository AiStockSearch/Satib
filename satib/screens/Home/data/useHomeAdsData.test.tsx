import { act, render } from '@testing-library/react-native';

import type { HomeAdsMapperCopy } from '../hooks/HomeHooks.types';
import type { HomeSectionItem } from '../Home.types';
import { useHomeAdsData } from './useHomeAdsData';
import { uiLogInfo } from '@/core/logger';

const mockUseQuery = jest.fn();
const mockUseInfiniteQuery = jest.fn();
const mockMapAdToHomeItem = jest.fn();
const mockAdsApi = {
  getRecommendedAds: jest.fn(),
  getAds: jest.fn(),
};

jest.mock('@tanstack/react-query', () => ({
  useQuery: (...args: unknown[]) => mockUseQuery(...args),
  useInfiniteQuery: (...args: unknown[]) => mockUseInfiniteQuery(...args),
}));

jest.mock('../domain', () => ({
  mapAdToHomeItem: (...args: unknown[]) => mockMapAdToHomeItem(...args),
}));

jest.mock('@/api/ads', () => ({
  adsApi: mockAdsApi,
}));

jest.mock('@/core/logger', () => ({
  uiLogInfo: jest.fn(),
}));

const settings = {
  market: 'uz',
  locale: 'ru',
  versionTree: 'v1',
  versionById: 1,
};

const copy: HomeAdsMapperCopy = {
  fallbackTitle: 'fallback',
  urgentBadge: 'urgent',
  highlightedBadge: 'highlighted',
  negotiablePriceLabel: 'negotiable',
  exchangePriceLabel: 'exchange',
  freePriceLabel: 'free',
};

type AdsPage = {
  data?: Array<{ id: string; title?: string; photos?: unknown[] }>;
  hasMore?: boolean;
  nextCursor?: string | undefined;
};

describe('useHomeAdsData', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  function createFeaturedQuery() {
    return {
      data: { data: [] },
      isLoading: false,
      isError: false,
      isFetching: false,
      refetch: jest.fn(),
    };
  }

  function createAdsFeedQuery(pages: AdsPage[]) {
    return {
      data: { pages },
      hasNextPage: false,
      isFetchingNextPage: false,
      isLoading: false,
      isError: false,
      isFetching: false,
      fetchNextPage: jest.fn(),
      refetch: jest.fn(),
    };
  }

  function setupMapMock() {
    mockMapAdToHomeItem.mockImplementation(
      (ad: { id: string }, _index: number, _copy: HomeAdsMapperCopy, options: { listRowKey: string }): HomeSectionItem => ({
        id: ad.id,
        listRowKey: options.listRowKey,
        title: `mapped-${ad.id}`,
        subtitle: `sub-${ad.id}`,
      })
    );
  }

  function renderHarness(results: Array<ReturnType<typeof useHomeAdsData>>, revision: number) {
    function Harness({ revisionMarker }: { revisionMarker: number }) {
      const data = useHomeAdsData(settings, { copy });
      void revisionMarker;
      results.push(data);
      return null;
    }

    return render(<Harness revisionMarker={revision} />);
  }

  it('full remaps when page count is same but content changes', () => {
    setupMapMock();
    const pagesState = {
      current: [{ data: [{ id: 'ad-1' }] }] as AdsPage[],
    };

    mockUseQuery.mockReturnValue(createFeaturedQuery());
    mockUseInfiniteQuery.mockImplementation(() => createAdsFeedQuery(pagesState.current));

    const results: Array<ReturnType<typeof useHomeAdsData>> = [];
    let revision = 0;
    const screen = renderHarness(results, revision);

    expect(results.at(-1)?.feedItems.map((item) => item.id)).toEqual(['ad-1']);
    expect(mockMapAdToHomeItem).toHaveBeenCalledTimes(1);

    pagesState.current = [{ data: [{ id: 'ad-1-updated' }] }];
    revision += 1;
    function Harness({ revisionMarker }: { revisionMarker: number }) {
      const data = useHomeAdsData(settings, { copy });
      void revisionMarker;
      results.push(data);
      return null;
    }
    screen.rerender(<Harness revisionMarker={revision} />);

    expect(results.at(-1)?.feedItems.map((item) => item.id)).toEqual(['ad-1-updated']);
    expect(mockMapAdToHomeItem).toHaveBeenCalledTimes(2);
  });

  it('remaps all pages when existing page content changes while appending new page', () => {
    setupMapMock();
    const pagesState = {
      current: [{ data: [{ id: 'ad-1' }] }] as AdsPage[],
    };

    mockUseQuery.mockReturnValue(createFeaturedQuery());
    mockUseInfiniteQuery.mockImplementation(() => createAdsFeedQuery(pagesState.current));

    const results: Array<ReturnType<typeof useHomeAdsData>> = [];
    let revision = 0;
    const screen = renderHarness(results, revision);
    expect(results.at(-1)?.feedItems.map((item) => item.id)).toEqual(['ad-1']);

    pagesState.current = [{ data: [{ id: 'ad-1-updated' }] }, { data: [{ id: 'ad-2' }] }];
    revision += 1;
    function Harness({ revisionMarker }: { revisionMarker: number }) {
      const data = useHomeAdsData(settings, { copy });
      void revisionMarker;
      results.push(data);
      return null;
    }
    screen.rerender(<Harness revisionMarker={revision} />);

    expect(results.at(-1)?.feedItems.map((item) => item.id)).toEqual(['ad-1-updated', 'ad-2']);
  });

  it('resets on empty pages and accumulates again after reload', () => {
    setupMapMock();
    const pagesState = {
      current: [{ data: [{ id: 'ad-1' }] }] as AdsPage[],
    };

    mockUseQuery.mockReturnValue(createFeaturedQuery());
    mockUseInfiniteQuery.mockImplementation(() => createAdsFeedQuery(pagesState.current));

    const results: Array<ReturnType<typeof useHomeAdsData>> = [];
    let revision = 0;
    const screen = renderHarness(results, revision);

    expect(results.at(-1)?.feedItems.map((item) => item.id)).toEqual(['ad-1']);
    expect(mockMapAdToHomeItem).toHaveBeenCalledTimes(1);

    pagesState.current = [];
    revision += 1;
    function Harness({ revisionMarker }: { revisionMarker: number }) {
      const data = useHomeAdsData(settings, { copy });
      void revisionMarker;
      results.push(data);
      return null;
    }
    screen.rerender(<Harness revisionMarker={revision} />);

    expect(results.at(-1)?.feedItems).toEqual([]);
    expect(mockMapAdToHomeItem).toHaveBeenCalledTimes(1);

    pagesState.current = [{ data: [{ id: 'ad-2' }] }, { data: [{ id: 'ad-3' }] }];
    revision += 1;
    screen.rerender(<Harness revisionMarker={revision} />);

    expect(results.at(-1)?.feedItems.map((item) => item.id)).toEqual(['ad-2', 'ad-3']);
    expect(mockMapAdToHomeItem).toHaveBeenCalledTimes(3);
  });

  it('uses non-always refetch policy for feed query on re-entry', () => {
    setupMapMock();
    mockUseQuery.mockReturnValue(createFeaturedQuery());
    mockUseInfiniteQuery.mockReturnValue(createAdsFeedQuery([]));

    const results: Array<ReturnType<typeof useHomeAdsData>> = [];
    renderHarness(results, 0);

    const queryOptions = mockUseInfiniteQuery.mock.calls.at(0)?.[0] as { refetchOnMount?: unknown } | undefined;
    expect(queryOptions?.refetchOnMount).toBe(true);
  });

  it('emits append start/done with measurable duration', async () => {
    setupMapMock();
    const fetchNextPage = jest.fn().mockResolvedValue(undefined);
    const featuredQuery = createFeaturedQuery();
    mockUseQuery.mockReturnValue(featuredQuery);
    mockUseInfiniteQuery.mockReturnValue({
      ...createAdsFeedQuery([]),
      hasNextPage: true,
      fetchNextPage,
    });

    const nowSpy = jest.spyOn(Date, 'now');
    nowSpy.mockReturnValueOnce(1_000);
    nowSpy.mockReturnValueOnce(1_125);
    nowSpy.mockReturnValueOnce(1_170);

    const results: Array<ReturnType<typeof useHomeAdsData>> = [];
    renderHarness(results, 0);

    await act(async () => {
      results.at(-1)?.onLoadMoreRecommendations();
      await Promise.resolve();
    });

    const perfPayloads = (uiLogInfo as jest.MockedFunction<typeof uiLogInfo>).mock.calls
      .filter((call) => call[0] === 'home.perf')
      .map((call) => call[1] as { event?: string; durationMs?: number });

    expect(perfPayloads.some((payload) => payload.event === 'home.perf.recommendations_append_start')).toBe(true);
    const appendDonePayload = perfPayloads.find((payload) => payload.event === 'home.perf.recommendations_append_done');
    expect(appendDonePayload).toBeDefined();
    expect((appendDonePayload?.durationMs ?? 0) > 0).toBe(true);
    nowSpy.mockRestore();
  });

  it('keeps explicit retry behavior and emits refetch start/done', async () => {
    setupMapMock();
    const featuredRefetch = jest.fn().mockResolvedValue(undefined);
    const feedRefetch = jest.fn().mockResolvedValue(undefined);
    mockUseQuery.mockReturnValue({
      ...createFeaturedQuery(),
      refetch: featuredRefetch,
    });
    mockUseInfiniteQuery.mockReturnValue({
      ...createAdsFeedQuery([]),
      refetch: feedRefetch,
    });

    const nowSpy = jest.spyOn(Date, 'now');
    nowSpy.mockReturnValueOnce(2_000);
    nowSpy.mockReturnValueOnce(2_080);
    nowSpy.mockReturnValueOnce(2_150);

    const results: Array<ReturnType<typeof useHomeAdsData>> = [];
    renderHarness(results, 0);

    await act(async () => {
      results.at(-1)?.onRetry();
      await Promise.resolve();
    });

    expect(featuredRefetch).toHaveBeenCalledTimes(1);
    expect(feedRefetch).toHaveBeenCalledTimes(1);

    const perfPayloads = (uiLogInfo as jest.MockedFunction<typeof uiLogInfo>).mock.calls
      .filter((call) => call[0] === 'home.perf')
      .map((call) => call[1] as { event?: string; durationMs?: number });

    expect(perfPayloads.some((payload) => payload.event === 'home.perf.refetch_start')).toBe(true);
    const refetchDonePayload = perfPayloads.find((payload) => payload.event === 'home.perf.refetch_done');
    expect(refetchDonePayload).toBeDefined();
    expect((refetchDonePayload?.durationMs ?? 0) > 0).toBe(true);
    nowSpy.mockRestore();
  });

  it('skips refetch perf logs when retry has no executable refetch tasks', async () => {
    setupMapMock();
    mockUseQuery.mockReturnValue({
      ...createFeaturedQuery(),
      isFetching: true,
      refetch: jest.fn(),
    });
    mockUseInfiniteQuery.mockReturnValue({
      ...createAdsFeedQuery([]),
      isFetching: true,
      isFetchingNextPage: true,
      refetch: jest.fn(),
    });

    const results: Array<ReturnType<typeof useHomeAdsData>> = [];
    renderHarness(results, 0);

    await act(async () => {
      results.at(-1)?.onRetry();
      await Promise.resolve();
    });

    const perfPayloads = (uiLogInfo as jest.MockedFunction<typeof uiLogInfo>).mock.calls
      .filter((call) => call[0] === 'home.perf')
      .map((call) => call[1] as { event?: string });
    expect(perfPayloads.some((payload) => payload.event === 'home.perf.refetch_start')).toBe(false);
    expect(perfPayloads.some((payload) => payload.event === 'home.perf.refetch_done')).toBe(false);
  });
});
