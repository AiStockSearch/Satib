import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '@shopify/restyle';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import {
  buildPaymentsLedgerSortChoiceOptions,
  SORT_SURFACE_OPTION_TEST_ID_PREFIX,
} from '@/components/Feature/sort';
import { useUserMeBalanceQuery, usersApi } from '@/api/users';
import type { AppRestyleTheme } from '@/theme';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppStackParamList } from '@/navigation/types';
import { uiLogInfo } from '@/core/logger';

import { PaymentsView } from './Payments.screen';
import {
  EMPTY_PAYMENTS_SEARCH_CRITERIA,
  type PaymentItemModel,
  type PaymentsSearchCriteria,
  type PaymentsViewProps,
} from './Payments.types';

function formatDateRu(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('ru-RU');
}

function normalizeNumberInput(value: string): number | null {
  const normalized = value.replace(/\s+/g, '').replace(',', '.').trim();
  if (normalized.length === 0) return null;
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) return null;
  return parsed;
}

function parseDateInput(value: string, endOfDay: boolean): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const dots = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(trimmed);
  if (dots) {
    const day = Number(dots[1]);
    const month = Number(dots[2]) - 1;
    const year = Number(dots[3]);
    const date = new Date(
      year,
      month,
      day,
      endOfDay ? 23 : 0,
      endOfDay ? 59 : 0,
      endOfDay ? 59 : 0,
      999
    );
    return Number.isNaN(date.getTime()) ? null : date.getTime();
  }

  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (iso) {
    const year = Number(iso[1]);
    const month = Number(iso[2]) - 1;
    const day = Number(iso[3]);
    const date = new Date(
      year,
      month,
      day,
      endOfDay ? 23 : 0,
      endOfDay ? 59 : 0,
      endOfDay ? 59 : 0,
      999
    );
    return Number.isNaN(date.getTime()) ? null : date.getTime();
  }

  return null;
}

function normalizePaymentNumber(value: string): string {
  return value.replace(/[^\dA-Za-z]/g, '').toLowerCase();
}

function hasActiveSearchCriteria(criteria: PaymentsSearchCriteria): boolean {
  return Object.values(criteria).some((value) => value.trim().length > 0);
}

function buildSearchSummary(i18n: any, criteria: PaymentsSearchCriteria): string | undefined {
  const activeCount = Object.values(criteria).filter((value) => value.trim().length > 0).length;
  if (activeCount === 0) return undefined;
  return `${i18n._(t`Поиск активен`)}: ${activeCount}`;
}

function applyPaymentsSearchCriteria(
  items: PaymentItemModel[],
  criteria: PaymentsSearchCriteria
): PaymentItemModel[] {
  const amountFrom = normalizeNumberInput(criteria.amountFrom);
  const amountTo = normalizeNumberInput(criteria.amountTo);
  const dateFrom = parseDateInput(criteria.dateFrom, false);
  const dateTo = parseDateInput(criteria.dateTo, true);
  const numberQuery = normalizePaymentNumber(criteria.paymentNumber);
  const productQuery = criteria.productQuery.trim().toLowerCase();

  return items.filter((item) => {
    const amountAbs = Math.abs(item.amountValue ?? 0);
    if (amountFrom !== null && amountAbs < amountFrom) return false;
    if (amountTo !== null && amountAbs > amountTo) return false;

    if (dateFrom !== null || dateTo !== null) {
      const ts = item.transactionTimestamp ?? null;
      if (ts === null) return false;
      if (dateFrom !== null && ts < dateFrom) return false;
      if (dateTo !== null && ts > dateTo) return false;
    }

    if (numberQuery.length > 0) {
      const itemOrderNumber = normalizePaymentNumber(item.orderNumberText);
      if (!itemOrderNumber.includes(numberQuery)) return false;
    }

    if (productQuery.length > 0) {
      const hay = `${item.title} ${item.detailsTitle ?? ''}`.toLowerCase();
      if (!hay.includes(productQuery)) return false;
    }

    return true;
  });
}

type BalanceTx = {
  id: string;
  type?: string;
  amount?: number;
  currency?: string;
  status?: string;
  description?: string;
  createdAt?: string;
  idempotencyKey?: string;
  meta?: unknown;
};

function pickMeta(tx: BalanceTx): Record<string, unknown> | null {
  if (!tx.meta || typeof tx.meta !== 'object') return null;
  return tx.meta as Record<string, unknown>;
}

function buildServicesLine(meta: Record<string, unknown> | null): string | null {
  const list = meta?.services;
  if (!Array.isArray(list) || list.length === 0) return null;
  const parts = list
    .map((s) => {
      if (!s || typeof s !== 'object') return null;
      const code = String((s as any).code ?? '').trim();
      const days = Number((s as any).durationDays ?? 0);
      if (!code) return null;
      if (Number.isFinite(days) && days > 0) return `${code} • ${Math.floor(days)}д`;
      return code;
    })
    .filter(Boolean) as string[];
  return parts.length > 0 ? parts.join(', ') : null;
}

const PROMOTION_SERVICE_LABELS_RU: Record<string, string> = {
  TOP: 'Топ',
  URGENT: 'Срочно',
  PRICE_HIGHLIGHT: 'выделение ценой',
  AD_HIGHLIGHT: 'выделение цветом',
  AUTO_RENEW: 'автопродление',
  REELS: 'Reels',
};

function computePromotionUi(meta: Record<string, unknown> | null): {
  title?: string;
  validUntilText?: string;
} {
  const services = meta?.services;
  if (!Array.isArray(services) || services.length === 0) return {};

  const labels: string[] = [];
  let maxDays = 0;
  for (const s of services) {
    if (!s || typeof s !== 'object') continue;
    const codeRaw = String((s as any).code ?? '')
      .trim()
      .toUpperCase();
    const label = PROMOTION_SERVICE_LABELS_RU[codeRaw] ?? (codeRaw || null);
    if (label) labels.push(label);
    const days = Number((s as any).durationDays ?? 0);
    if (Number.isFinite(days) && days > maxDays) maxDays = Math.floor(days);
  }

  const title =
    maxDays > 0 ? `${maxDays} дней продвижения/\n${labels.join('/')}` : labels.join('/');
  return { title };
}

type PaymentAmountSemantic = { positive: string; negative: string };

function mapTxToPaymentItem(
  i18n: any,
  tx: BalanceTx,
  balanceAfter: number,
  amountSemantic: PaymentAmountSemantic
): PaymentItemModel {
  const amount = typeof tx.amount === 'number' && Number.isFinite(tx.amount) ? tx.amount : 0;
  const isPositive = amount >= 0;
  const amountText = `${isPositive ? '' : '-'}${new Intl.NumberFormat('ru-RU').format(Math.abs(Math.floor(amount)))} ${i18n._(t`сум`)}`;
  const meta = pickMeta(tx);
  const targetAdId =
    tx.type === 'PROMOTION_PURCHASE' &&
    typeof meta?.adId === 'string' &&
    meta.adId.trim().length > 0
      ? meta.adId.trim()
      : undefined;
  const targetAdTitle =
    tx.type === 'PROMOTION_PURCHASE' &&
    typeof meta?.adTitle === 'string' &&
    meta.adTitle.trim().length > 0
      ? meta.adTitle.trim()
      : undefined;
  const detailsTitle =
    typeof meta?.adTitle === 'string' && meta.adTitle.trim().length > 0
      ? meta.adTitle.trim()
      : undefined;
  const promotionUi = tx.type === 'PROMOTION_PURCHASE' ? computePromotionUi(meta) : {};
  const title = promotionUi.title ?? tx.description ?? i18n._(t`Пополнение счёта`);

  let validUntilText: string | undefined;
  if (tx.type === 'PROMOTION_PURCHASE') {
    const services = meta?.services;
    let maxDays = 0;
    if (Array.isArray(services)) {
      for (const s of services) {
        if (!s || typeof s !== 'object') continue;
        const days = Number((s as any).durationDays ?? 0);
        if (Number.isFinite(days) && days > maxDays) maxDays = Math.floor(days);
      }
    }
    if (tx.createdAt && maxDays > 0) {
      const created = new Date(tx.createdAt);
      if (!Number.isNaN(created.getTime())) {
        const until = new Date(created.getTime() + maxDays * 24 * 60 * 60 * 1000);
        // end of day 23:59 local time (close enough for mock)
        until.setHours(23, 59, 0, 0);
        validUntilText = `${i18n._(t`Действует до`)} 23:59 ${formatDateRu(until.toISOString())}`;
      }
    }
  } else {
    validUntilText = buildServicesLine(meta) ?? undefined;
  }
  return {
    id: tx.id,
    title,
    amountText,
    amountColor: isPositive ? amountSemantic.positive : amountSemantic.negative,
    balanceText: `${new Intl.NumberFormat('ru-RU').format(balanceAfter)} ${i18n._(t`сум`)}`,
    detailsTitle,
    validUntilText,
    orderNumberText: `№ ${tx.idempotencyKey ?? tx.id}`,
    dateText: tx.createdAt ? formatDateRu(tx.createdAt) : '',
    transactionTimestamp: tx.createdAt ? new Date(tx.createdAt).getTime() : undefined,
    targetAdId,
    targetAdTitle,
  };
}

import { colors as colorsConstants } from '@/constants/Colors';

export const PaymentsScreen = memo(function PaymentsScreen() {
  useEffect(() => {
    uiLogInfo('ui.action', {
      actionId: 'payments.open',
      screen: 'Payments',
      target: 'Screen',
    });
  }, []);

  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const paymentAmountSemantic = useMemo(
    () => ({
      positive: colorsConstants.badge.backgroundColor,
      negative: colorsConstants.footerLink.text,
    }),
    [colorsConstants.footerLink.text, colorsConstants.mainColor.text]
  );
  const [selectedSortId, setSelectedSortId] = useState('new');
  const order = selectedSortId === 'old' ? 'asc' : 'desc';
  const balanceQuery = useUserMeBalanceQuery({ select: 'transactions', order, limit: 20 });
  const [rawItems, setRawItems] = useState<PaymentItemModel[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [searchModalVisible, setSearchModalVisible] = useState(false);
  const [sortModalVisible, setSortModalVisible] = useState(false);
  const [searchCriteria, setSearchCriteria] = useState<PaymentsSearchCriteria>(
    EMPTY_PAYMENTS_SEARCH_CRITERIA
  );
  const sortOptions = useMemo(
    () =>
      buildPaymentsLedgerSortChoiceOptions({
        newLabel: i18n._(t`Новые`),
        oldLabel: i18n._(t`Старые`),
        amountHigh: i18n._(t`Сумма: больше`),
        amountLow: i18n._(t`Сумма: меньше`),
      }),
    [i18n, i18n.locale]
  );

  const selectedSortLabel = useMemo(() => {
    return sortOptions.find((o) => o.id === selectedSortId)?.label ?? i18n._(t`Новые`);
  }, [i18n, selectedSortId, sortOptions]);

  useEffect(() => {
    const data = balanceQuery.data as any;
    const txs = Array.isArray(data?.transactions) ? (data.transactions as BalanceTx[]) : [];
    const walletBalance =
      typeof data?.walletBalance === 'number' && Number.isFinite(data.walletBalance)
        ? Math.floor(data.walletBalance)
        : 0;
    // Compute balance after each transaction for UI.
    // For desc (newest first): first item shows current balance; older items roll back by amounts.
    // For asc (oldest first): infer starting balance from current - sum(amounts), then accumulate.
    const signedAmounts = txs.map((tx) =>
      typeof tx.amount === 'number' && Number.isFinite(tx.amount) ? Math.floor(tx.amount) : 0
    );
    if (order === 'asc') {
      const startBalance = walletBalance - signedAmounts.reduce((a, b) => a + b, 0);
      let running = startBalance;
      const mapped = txs.map((tx, idx) => {
        running += signedAmounts[idx] ?? 0;
        const item = mapTxToPaymentItem(i18n, tx, running, paymentAmountSemantic);
        return { ...item, amountValue: signedAmounts[idx] ?? 0 };
      });
      setRawItems(mapped);
    } else {
      let running = walletBalance;
      const mapped = txs.map((tx, idx) => {
        const amountValue = signedAmounts[idx] ?? 0;
        const item = mapTxToPaymentItem(i18n, tx, running, paymentAmountSemantic);
        running -= signedAmounts[idx] ?? 0;
        return { ...item, amountValue };
      });
      setRawItems(mapped);
    }
    setNextCursor(
      typeof data?.nextCursor === 'string' && data.nextCursor.length > 0 ? data.nextCursor : null
    );
  }, [balanceQuery.data, i18n, order, paymentAmountSemantic]);

  const onPressBack = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'payments.back.press',
      screen: 'Payments',
      target: 'HeaderBack',
    });
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Profile' as never);
  }, [navigation]);

  const onPressItem = useCallback(
    (item: PaymentItemModel) => {
      uiLogInfo('ui.action', {
        actionId: 'payments.item.press',
        screen: 'Payments',
        target: 'PaymentItemRow',
        paymentId: item.id,
        hasTargetAd: Boolean(item.targetAdId),
      });
      if (item.targetAdId) {
        navigation.navigate(APP_ROUTER.Details, {
          itemId: item.targetAdId,
          title: item.targetAdTitle ?? item.detailsTitle,
        });
      }
    },
    [navigation]
  );

  const onRefresh = useCallback(() => {
    void balanceQuery.refetch();
  }, [balanceQuery]);

  const onPressSearch = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'payments.search.open',
      screen: 'Payments',
      target: 'SearchButton',
    });
    setSearchModalVisible(true);
  }, []);

  const onPressOpenSortModal = useCallback(() => {
    uiLogInfo('ui.action', {
      actionId: 'payments.sort.open',
      screen: 'Payments',
      target: 'SortButton',
    });
    setSortModalVisible(true);
  }, []);

  const onCloseSortModal = useCallback(() => {
    setSortModalVisible(false);
  }, []);

  const onSelectSortFromModal = useCallback((id: string) => {
    setSelectedSortId(id);
    setSortModalVisible(false);
  }, []);

  const onCloseSearchModal = useCallback(() => {
    setSearchModalVisible(false);
  }, []);

  const onApplySearch = useCallback((criteria: PaymentsSearchCriteria) => {
    setSearchCriteria(criteria);
  }, []);

  const onLoadMore = useCallback(async () => {
    if (!nextCursor) return;
    if (isLoadingMore) return;
    setIsLoadingMore(true);
    try {
      const data = (await usersApi.getMyBalance({
        select: 'transactions',
        cursor: nextCursor,
        limit: 20,
        order,
      })) as any;
      const txs = Array.isArray(data?.transactions) ? (data.transactions as BalanceTx[]) : [];
      const walletBalance =
        typeof data?.walletBalance === 'number' && Number.isFinite(data.walletBalance)
          ? Math.floor(data.walletBalance)
          : 0;
      // For load-more we don't recompute full running balance across pages; keep current behaviour:
      // show same balanceAfter for this page as snapshot (still better than constant for all items on first page).
      setRawItems((prev) => [
        ...prev,
        ...txs.map((tx) => {
          const item = mapTxToPaymentItem(i18n, tx, walletBalance, paymentAmountSemantic);
          const amountValue =
            typeof tx.amount === 'number' && Number.isFinite(tx.amount) ? Math.floor(tx.amount) : 0;
          return { ...item, amountValue };
        }),
      ]);
      setNextCursor(
        typeof data?.nextCursor === 'string' && data.nextCursor.length > 0 ? data.nextCursor : null
      );
    } finally {
      setIsLoadingMore(false);
    }
  }, [i18n, isLoadingMore, nextCursor, order, paymentAmountSemantic]);

  const items = useMemo(() => {
    const filtered = applyPaymentsSearchCriteria(rawItems, searchCriteria);

    if (selectedSortId === 'amount-high') {
      return [...filtered].sort(
        (a, b) => Math.abs(b.amountValue ?? 0) - Math.abs(a.amountValue ?? 0)
      );
    }
    if (selectedSortId === 'amount-low') {
      return [...filtered].sort(
        (a, b) => Math.abs(a.amountValue ?? 0) - Math.abs(b.amountValue ?? 0)
      );
    }
    return filtered;
  }, [rawItems, searchCriteria, selectedSortId]);

  const hasActiveSearch = useMemo(() => hasActiveSearchCriteria(searchCriteria), [searchCriteria]);
  const searchSummaryText = useMemo(
    () => buildSearchSummary(i18n, searchCriteria),
    [i18n, i18n.locale, searchCriteria]
  );

  const viewProps = useMemo<PaymentsViewProps>(
    () => ({
      screenBg: theme.colors.paymentsScreenCanvas,
      headerTitle: i18n._(t`Платежи`),
      filterLabel: `${i18n._(t`Сортировать по`)}`,
      filterDescription: selectedSortLabel,
      sortOptions,
      sortModalVisible,
      sortModalCloseLabel: i18n._(t`Закрыть`),
      sortOptionTestIDPrefix: SORT_SURFACE_OPTION_TEST_ID_PREFIX['payments-ledger'],
      selectedSortId,
      items,
      searchCriteria,
      searchModalVisible,
      hasActiveSearch,
      searchSummaryText,
      isInitialLoading: Boolean(balanceQuery.isPending && rawItems.length === 0),
      isError: Boolean(balanceQuery.isError && rawItems.length === 0),
      isRefreshing: Boolean(balanceQuery.isRefetching || balanceQuery.isPending),
      isLoadingMore,
      emptyTitle: i18n._(t`Пока нет платежей`),
      emptySubtitle: i18n._(t`Когда появятся операции, вы увидите их здесь`),
      errorTitle: i18n._(t`Не удалось загрузить платежи`),
      errorSubtitle: i18n._(t`Проверьте сеть и нажмите «Повторить»`),
      retryLabel: i18n._(t`Повторить`),
      onPressBack,
      onPressOpenSortModal,
      onCloseSortModal,
      onSelectSorting: onSelectSortFromModal,
      onPressSearch,
      onCloseSearchModal,
      onApplySearch,
      onPressItem,
      onRefresh,
      onLoadMore,
    }),
    [
      balanceQuery.isPending,
      balanceQuery.isRefetching,
      i18n,
      isLoadingMore,
      items,
      onApplySearch,
      onCloseSearchModal,
      onCloseSortModal,
      onSelectSortFromModal,
      onPressItem,
      onPressOpenSortModal,
      onPressSearch,
      onLoadMore,
      onPressBack,
      onRefresh,
      hasActiveSearch,
      rawItems.length,
      searchModalVisible,
      sortModalVisible,
      searchCriteria,
      searchSummaryText,
      selectedSortId,
      selectedSortLabel,
      sortOptions,
      theme.colors.paymentsScreenCanvas,
    ]
  );

  return <PaymentsView {...viewProps} />;
});
