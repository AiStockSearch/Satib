import React from 'react';
import { act, renderHook } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { useDetailsReportComplaintFlow } from '../useDetailsReportComplaintFlow';

const mockCreateComplaint = jest.fn();

jest.mock('@/api/complaints', () => {
  const actual = jest.requireActual('@/api/complaints');
  return {
    ...actual,
    complaintsApi: {
      ...actual.complaintsApi,
      createComplaint: (...args: unknown[]) => mockCreateComplaint(...args),
    },
  };
});

function wrapperForClient(qc: QueryClient) {
  return function W({ children }: { children: React.ReactNode }) {
    return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
  };
}

describe('useDetailsReportComplaintFlow', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('rejects with copy.noReasonsError when payload has no reasons', async () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });

    const { result } = renderHook(
      () =>
        useDetailsReportComplaintFlow(
          'ad-1',
          [{ id: 'other', label: 'Other' }],
          { fallbackError: 'fallback', noReasonsError: 'no-reasons', reasonsHeaderPrefix: 'Reasons:' }
        ),
      { wrapper: wrapperForClient(qc) }
    );

    let caught: unknown = null;
    await act(async () => {
      try {
        await result.current.reportComplaintMutation.mutateAsync({ reasons: [], comment: 'x' });
      } catch (e) {
        caught = e;
      }
    });
    expect(caught).toBeInstanceOf(Error);
    expect((caught as Error).message).toContain('no-reasons');
    expect(mockCreateComplaint).not.toHaveBeenCalled();
  });

  it('clears queued modal timer on unmount', () => {
    jest.useFakeTimers();
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });

    const { result, unmount } = renderHook(
      () =>
        useDetailsReportComplaintFlow(
          'ad-1',
          [{ id: 'other', label: 'Other' }],
          { fallbackError: 'fallback', noReasonsError: 'no-reasons', reasonsHeaderPrefix: 'Reasons:' }
        ),
      { wrapper: wrapperForClient(qc) }
    );

    const openNext = jest.fn();
    act(() => {
      result.current.actions.queueNextModal(() => {
        openNext();
      });
    });

    unmount();
    act(() => {
      jest.runOnlyPendingTimers();
    });
    expect(openNext).not.toHaveBeenCalled();
    jest.useRealTimers();
  });
});

