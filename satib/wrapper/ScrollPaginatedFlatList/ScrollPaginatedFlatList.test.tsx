/// <reference types="jest" />

import React, { createRef, Profiler } from 'react';
import { FlatList, Text } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { ScrollPaginatedFlatList } from './ScrollPaginatedFlatList';
import type {
  ScrollPaginatedFlatListHandle,
  ScrollPaginatedFlatListPerformanceProps,
} from './ScrollPaginatedFlatList.types';

type Row = { id: string; label: string };

function LinguiTestWrapper({ children }: { children: React.ReactNode }) {
  return <LinguiProvider>{children}</LinguiProvider>;
}

function renderWithLingui(ui: React.ReactElement, options?: Parameters<typeof render>[1]) {
  return render(ui, { wrapper: LinguiTestWrapper, ...options });
}

const LIST_TEST_ID = 'paginated-list-test';

function fireScrollNearEnd(
  list: unknown,
  options: { viewportHeight?: number; contentHeight?: number; distanceFromEnd?: number } = {},
) {
  const viewportHeight = options.viewportHeight ?? 600;
  const contentHeight = options.contentHeight ?? 2000;
  const distanceFromEnd = options.distanceFromEnd ?? 100;
  const y = Math.max(0, contentHeight - viewportHeight - distanceFromEnd);
  fireEvent.scroll(list as Parameters<typeof fireEvent.scroll>[0], {
    nativeEvent: {
      contentOffset: { x: 0, y },
      contentSize: { width: 400, height: contentHeight },
      layoutMeasurement: { width: 400, height: viewportHeight },
    },
  });
}

function baseProps(
  overrides: Partial<{
    testID: string;
    data: Row[];
    keyExtractor: (x: Row) => string;
    renderItem: (p: { item: Row }) => React.ReactElement;
    onLoadMore: () => void;
    hasMore: boolean;
    onScroll: (e: unknown) => void;
    renderListFooter: (ctx: { itemCount: number }) => React.ReactElement;
    performanceOverrides: ScrollPaginatedFlatListPerformanceProps<Row>;
  }> = {},
) {
  const data: Row[] = Array.from({ length: 24 }, (_, i) => ({
    id: String(i),
    label: `row-${i}`,
  }));
  return {
    testID: LIST_TEST_ID,
    data,
    keyExtractor: (x: Row) => x.id,
    renderItem: ({ item }: { item: Row }) => <Text>{item.label}</Text>,
    performanceOverrides: { initialNumToRender: 40, windowSize: 21 },
    ...overrides,
  };
}

describe('ScrollPaginatedFlatList', () => {
  it('renders items', () => {
    const data = [
      { id: '1', label: 'A' },
      { id: '2', label: 'B' },
    ];

    const { getByText } = renderWithLingui(
      <ScrollPaginatedFlatList
        data={data}
        keyExtractor={(x) => x.id}
        renderItem={({ item }) => <Text>{item.label}</Text>}
      />
    );

    expect(getByText('A')).toBeTruthy();
    expect(getByText('B')).toBeTruthy();
  });

  it('calls onLoadMore and shows bottom loader when within default 200px of end', () => {
    const onLoadMore = jest.fn();
    const { getByTestId, getByLabelText } = renderWithLingui(
      <ScrollPaginatedFlatList<Row> {...baseProps({ onLoadMore, hasMore: true })} />
    );

    fireScrollNearEnd(getByTestId(LIST_TEST_ID));

    expect(onLoadMore).toHaveBeenCalledTimes(1);
    expect(getByLabelText('list-loading-more')).toBeTruthy();
  });

  it('does not call onLoadMore when hasMore is false', () => {
    const onLoadMore = jest.fn();
    const { getByTestId } = renderWithLingui(
      <ScrollPaginatedFlatList<Row> {...baseProps({ onLoadMore, hasMore: false })} />
    );

    fireScrollNearEnd(getByTestId(LIST_TEST_ID));

    expect(onLoadMore).not.toHaveBeenCalled();
  });

  it('forwards onScroll from parent', () => {
    const onScroll = jest.fn();
    const { getByTestId } = renderWithLingui(
      <ScrollPaginatedFlatList<Row> {...baseProps({ onScroll })} />
    );

    fireScrollNearEnd(getByTestId(LIST_TEST_ID), { distanceFromEnd: 400 });

    expect(onScroll).toHaveBeenCalled();
  });

  it('forwards refreshing and onRefresh to FlatList (pull-to-refresh on top)', () => {
    const onRefresh = jest.fn();
    const { UNSAFE_getByType } = renderWithLingui(
      <ScrollPaginatedFlatList<Row>
        {...baseProps()}
        refreshing
        onRefresh={onRefresh}
      />
    );

    const list = UNSAFE_getByType(FlatList);
    expect(list.props.refreshing).toBe(true);
    expect(list.props.onRefresh).toBe(onRefresh);
  });

  it('appendItems adds rows and hides loader', () => {
    const ref = createRef<ScrollPaginatedFlatListHandle<Row>>();
    const onLoadMore = jest.fn();
    const { getByTestId, getByText, getByLabelText, queryByLabelText } = renderWithLingui(
      <ScrollPaginatedFlatList<Row> ref={ref} {...baseProps({ onLoadMore, hasMore: true })} />
    );

    fireScrollNearEnd(getByTestId(LIST_TEST_ID));
    expect(getByLabelText('list-loading-more')).toBeTruthy();

    act(() => {
      ref.current?.appendItems([{ id: 'new-1', label: 'Appended' }]);
    });

    expect(queryByLabelText('list-loading-more')).toBeNull();
    expect(getByText('Appended')).toBeTruthy();
    expect(onLoadMore).toHaveBeenCalledTimes(1);
  });

  it('cancelLoadMore hides loader without appending', () => {
    const ref = createRef<ScrollPaginatedFlatListHandle<Row>>();
    const onLoadMore = jest.fn();
    const { getByTestId, getByLabelText, queryByLabelText } = renderWithLingui(
      <ScrollPaginatedFlatList<Row> ref={ref} {...baseProps({ onLoadMore, hasMore: true })} />
    );

    fireScrollNearEnd(getByTestId(LIST_TEST_ID));
    expect(getByLabelText('list-loading-more')).toBeTruthy();

    act(() => {
      ref.current?.cancelLoadMore();
    });

    expect(queryByLabelText('list-loading-more')).toBeNull();
  });

  it('renderListFooter receives updated itemCount after appendItems', () => {
    const ref = createRef<ScrollPaginatedFlatListHandle<Row>>();
    const onLoadMore = jest.fn();
    let lastCount = -1;
    const { getByTestId, getByText } = renderWithLingui(
      <ScrollPaginatedFlatList<Row>
        ref={ref}
        {...baseProps({
          onLoadMore,
          hasMore: true,
          renderListFooter: ({ itemCount }) => {
            lastCount = itemCount;
            return <Text testID='footer-count'>count:{itemCount}</Text>;
          },
        })}
      />
    );

    expect(getByText(/count:24/)).toBeTruthy();
    expect(lastCount).toBe(24);

    fireScrollNearEnd(getByTestId(LIST_TEST_ID));
    act(() => {
      ref.current?.appendItems([{ id: 'x', label: 'X' }]);
    });

    expect(getByText(/count:25/)).toBeTruthy();
    expect(lastCount).toBe(25);
    expect(getByText('X')).toBeTruthy();
  });

  it('clears appended slice when data reference changes', () => {
    const ref = createRef<ScrollPaginatedFlatListHandle<Row>>();
    const dataA: Row[] = [{ id: '1', label: 'A' }];
    const { rerender, getByText, queryByText } = renderWithLingui(
      <ScrollPaginatedFlatList<Row>
        ref={ref}
        testID={LIST_TEST_ID}
        data={dataA}
        keyExtractor={(x) => x.id}
        renderItem={({ item }) => <Text>{item.label}</Text>}
      />
    );

    act(() => {
      ref.current?.appendItems([{ id: '2', label: 'B' }]);
    });
    expect(getByText('B')).toBeTruthy();

    const dataB: Row[] = [{ id: '9', label: 'Z' }];
    rerender(
      <ScrollPaginatedFlatList<Row>
        ref={ref}
        testID={LIST_TEST_ID}
        data={dataB}
        keyExtractor={(x) => x.id}
        renderItem={({ item }) => <Text>{item.label}</Text>}
      />
    );

    expect(queryByText('B')).toBeNull();
    expect(getByText('Z')).toBeTruthy();
  });

  it('getFlatList returns native list ref', () => {
    const ref = createRef<ScrollPaginatedFlatListHandle<Row>>();
    renderWithLingui(<ScrollPaginatedFlatList<Row> ref={ref} {...baseProps()} />);

    expect(ref.current?.getFlatList()).toBeTruthy();
  });

  it('performs additional commits after loading state and after appendItems (re-render)', () => {
    let profilerCommits = 0;
    const ref = createRef<ScrollPaginatedFlatListHandle<Row>>();
    const onLoadMore = jest.fn();

    const { getByTestId } = renderWithLingui(
      <Profiler
        id='scroll-paginated-flat-list'
        onRender={() => {
          profilerCommits += 1;
        }}
      >
        <ScrollPaginatedFlatList<Row> ref={ref} {...baseProps({ onLoadMore, hasMore: true })} />
      </Profiler>,
    );

    const afterMount = profilerCommits;
    expect(afterMount).toBeGreaterThanOrEqual(1);

    act(() => {
      fireScrollNearEnd(getByTestId(LIST_TEST_ID));
    });
    const afterLoadMoreTriggered = profilerCommits;
    expect(afterLoadMoreTriggered).toBeGreaterThan(afterMount);

    act(() => {
      ref.current?.appendItems([{ id: 'rerender-probe', label: 'RerenderProbe' }]);
    });
    expect(profilerCommits).toBeGreaterThan(afterLoadMoreTriggered);
  });

  it('renderItem runs again for new rows after appendItems (list re-render)', () => {
    let renderItemInvocationCount = 0;
    const ref = createRef<ScrollPaginatedFlatListHandle<Row>>();
    const renderItem = ({ item }: { item: Row }) => {
      renderItemInvocationCount += 1;
      return <Text>{item.label}</Text>;
    };

    const { getByTestId } = renderWithLingui(
      <ScrollPaginatedFlatList<Row>
        ref={ref}
        {...baseProps({
          onLoadMore: jest.fn(),
          hasMore: true,
          renderItem,
        })}
      />,
    );

    const countAfterMount = renderItemInvocationCount;
    expect(countAfterMount).toBeGreaterThan(0);

    act(() => {
      fireScrollNearEnd(getByTestId(LIST_TEST_ID));
    });
    const countAfterLoading = renderItemInvocationCount;

    act(() => {
      ref.current?.appendItems([{ id: 'extra', label: 'ExtraRow' }]);
    });

    expect(renderItemInvocationCount).toBeGreaterThan(countAfterLoading);
    expect(renderItemInvocationCount).toBeGreaterThanOrEqual(countAfterMount + 1);
  });
});
