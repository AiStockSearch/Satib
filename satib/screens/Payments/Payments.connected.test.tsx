/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { act, render } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { LinguiProvider } from '@/i18n/LinguiProvider';

import { PaymentsScreen } from './Payments.connected';

let capturedProps: any;

jest.mock('./Payments.screen', () => ({
  PaymentsView: (props: any) => {
    capturedProps = props;
    return null;
  },
}));

const mockCanGoBack = jest.fn();
const mockGoBack = jest.fn();
const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    canGoBack: mockCanGoBack,
    goBack: mockGoBack,
    navigate: mockNavigate,
  }),
}));

jest.mock('@/components/useColorScheme', () => ({
  useColorScheme: () => 'light',
}));

jest.mock('@/api/users', () => {
  const transactions = [
    {
      id: 'tx-1',
      amount: 1000,
      description: 'Пополнение счета',
      createdAt: '2026-04-10T10:00:00.000Z',
      idempotencyKey: '780ffa48',
    },
    {
      id: 'tx-2',
      amount: -500,
      description: 'Покупка услуги',
      createdAt: '2026-04-09T10:00:00.000Z',
      idempotencyKey: 'df47d05c',
    },
    {
      id: 'tx-3',
      amount: -2500,
      description: 'Оплата продвижения',
      createdAt: '2026-04-08T10:00:00.000Z',
      idempotencyKey: '66646418',
      meta: { adTitle: 'Тестовый товар' },
    },
  ];

  const data = {
    walletBalance: 10000,
    transactions,
    nextCursor: null,
  };

  return {
    __esModule: true,
    useUserMeBalanceQuery: () => ({
      data,
      refetch: jest.fn(async () => undefined),
    }),
    usersApi: {
      fetchMoreMyBalance: jest.fn(async () => ({ transactions: [], nextCursor: null })),
    },
  };
});

describe('Payments.connected', () => {
  function renderWithProviders(ui: React.ReactElement) {
    const queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
      },
    });

    return render(
      <QueryClientProvider client={queryClient}>
        <LinguiProvider>{ui}</LinguiProvider>
      </QueryClientProvider>,
    );
  }

  beforeEach(() => {
    jest.clearAllMocks();
    capturedProps = undefined;
  });

  it('passes localized header, filter label and mock items', () => {
    mockCanGoBack.mockReturnValue(true);

    renderWithProviders(<PaymentsScreen />);

    expect(capturedProps.headerTitle).toBe('Платежи');
    expect(capturedProps.filterLabel).toBe('Сортировать по');
    expect(capturedProps.filterDescription).toBe('Новые');
    expect(capturedProps.sortOptionTestIDPrefix).toBe('payments-ledger-sort-option');
    expect(capturedProps.items).toHaveLength(3);
  });

  it('updates filter label after selecting sorting option', () => {
    mockCanGoBack.mockReturnValue(true);

    renderWithProviders(<PaymentsScreen />);

    act(() => {
      capturedProps.onSelectSorting('old');
    });
    expect(capturedProps.filterDescription).toBe('Старые');
  });

  it('applies product criteria and exposes active search summary', () => {
    mockCanGoBack.mockReturnValue(true);

    renderWithProviders(<PaymentsScreen />);

    act(() => {
      capturedProps.onApplySearch({
        amountFrom: '',
        amountTo: '',
        dateFrom: '',
        dateTo: '',
        paymentNumber: '',
        productQuery: 'товар',
      });
    });

    expect(capturedProps.items).toHaveLength(1);
    expect(capturedProps.hasActiveSearch).toBe(true);
    expect(capturedProps.searchSummaryText).toContain('Поиск активен');
  });

  it('goBack when canGoBack=true', () => {
    mockCanGoBack.mockReturnValue(true);

    renderWithProviders(<PaymentsScreen />);

    capturedProps.onPressBack();
    expect(mockGoBack).toHaveBeenCalledTimes(1);
  });

  it('navigates to Profile when canGoBack=false', () => {
    mockCanGoBack.mockReturnValue(false);

    renderWithProviders(<PaymentsScreen />);

    capturedProps.onPressBack();
    expect(mockNavigate).toHaveBeenCalledWith('Profile');
  });
});
