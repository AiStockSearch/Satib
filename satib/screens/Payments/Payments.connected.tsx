import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '@shopify/restyle';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';
import { useUserMeBalanceQuery, usersApi } from '@/api/users';
import type { AppRestyleTheme } from '@/theme';
import { APP_ROUTER } from '@/constants/ROUTER';
import type { AppStackParamList } from '@/navigation/types';

import { PaymentsView } from './Payments.screen';
import type { PaymentItemModel, PaymentsViewProps } from './Payments.types';

function formatDateRu(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('ru-RU');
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

function computePromotionUi(meta: Record<string, unknown> | null): { title?: string; validUntilText?: string } {
  const services = meta?.services;
  if (!Array.isArray(services) || services.length === 0) return {};

  const labels: string[] = [];
  let maxDays = 0;
  for (const s of services) {
    if (!s || typeof s !== 'object') continue;
    const codeRaw = String((s as any).code ?? '').trim().toUpperCase();
    const label = PROMOTION_SERVICE_LABELS_RU[codeRaw] ?? (codeRaw || null);
    if (label) labels.push(label);
    const days = Number((s as any).durationDays ?? 0);
    if (Number.isFinite(days) && days > maxDays) maxDays = Math.floor(days);
  }

  const title = maxDays > 0 ? `${maxDays} дней продвижения/\n${labels.join('/')}` : labels.join('/');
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
  const targetAdId = tx.type === 'PROMOTION_PURCHASE' && typeof meta?.adId === 'string' && meta.adId.trim().length > 0 ? meta.adId.trim() : undefined;
  const targetAdTitle =
    tx.type === 'PROMOTION_PURCHASE' && typeof meta?.adTitle === 'string' && meta.adTitle.trim().length > 0
      ? meta.adTitle.trim()
      : undefined;
  const detailsTitle = typeof meta?.adTitle === 'string' && meta.adTitle.trim().length > 0 ? meta.adTitle.trim() : undefined;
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
    targetAdId,
    targetAdTitle,
  };
}

export const PaymentsScreen = memo(function PaymentsScreen() {
  const { i18n } = useLingui();
  const theme = useTheme<AppRestyleTheme>();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const paymentAmountSemantic = useMemo(
    () => ({
      positive: theme.colors.paymentsTransactionAmountPositive,
      negative: theme.colors.paymentsTransactionAmountNegative,
    }),
    [theme.colors.paymentsTransactionAmountNegative, theme.colors.paymentsTransactionAmountPositive]
  );
  const [selectedSortId, setSelectedSortId] = useState('new');
  const order = selectedSortId === 'old' ? 'asc' : 'desc';
  const balanceQuery = useUserMeBalanceQuery({ select: 'transactions', order, limit: 20 });
  const [rawItems, setRawItems] = useState<PaymentItemModel[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [searchModalVisible, setSearchModalVisible] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const sortOptions = useMemo<SortSelectOption[]>(
    () => [
      { id: 'new', label: i18n._(t`Новые`) },
      { id: 'old', label: i18n._(t`Старые`) },
      { id: 'amount-high', label: i18n._(t`Сумма: больше`) },
      { id: 'amount-low', label: i18n._(t`Сумма: меньше`) },
    ],
    [i18n]
  );


  const selectedSortLabel = useMemo(() => {
    if (selectedSortId === 'old') return i18n._(t`Старые`);
    if (selectedSortId === 'amount-high') return i18n._(t`Сумма: больше`);
    if (selectedSortId === 'amount-low') return i18n._(t`Сумма: меньше`);
    return i18n._(t`Новые`);
  }, [i18n, selectedSortId]);

  useEffect(() => {
    const data = balanceQuery.data as any;
    const txs = Array.isArray(data?.transactions) ? (data.transactions as BalanceTx[]) : [];
    const walletBalance =
      typeof data?.walletBalance === 'number' && Number.isFinite(data.walletBalance) ? Math.floor(data.walletBalance) : 0;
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
    setNextCursor(typeof data?.nextCursor === 'string' && data.nextCursor.length > 0 ? data.nextCursor : null);
  }, [balanceQuery.data, i18n, order, paymentAmountSemantic]);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Profile' as never);
  }, [navigation]);

  const onPressItem = useCallback(
    (item: PaymentItemModel) => {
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
    setSearchModalVisible(true);
  }, []);

  const onCloseSearchModal = useCallback(() => {
    setSearchModalVisible(false);
  }, []);

  const onApplySearch = useCallback((value: string) => {
    setSearchValue(value);
  }, []);

  const onLoadMore = useCallback(async () => {
    if (!nextCursor) return;
    if (isLoadingMore) return;
    setIsLoadingMore(true);
    try {
      const data = (await usersApi.getMyBalance({ select: 'transactions', cursor: nextCursor, limit: 20, order })) as any;
      const txs = Array.isArray(data?.transactions) ? (data.transactions as BalanceTx[]) : [];
      const walletBalance =
        typeof data?.walletBalance === 'number' && Number.isFinite(data.walletBalance) ? Math.floor(data.walletBalance) : 0;
      // For load-more we don't recompute full running balance across pages; keep current behaviour:
      // show same balanceAfter for this page as snapshot (still better than constant for all items on first page).
      setRawItems((prev) => [
        ...prev,
        ...txs.map((tx) => {
          const item = mapTxToPaymentItem(i18n, tx, walletBalance, paymentAmountSemantic);
          const amountValue = typeof tx.amount === 'number' && Number.isFinite(tx.amount) ? Math.floor(tx.amount) : 0;
          return { ...item, amountValue };
        }),
      ]);
      setNextCursor(typeof data?.nextCursor === 'string' && data.nextCursor.length > 0 ? data.nextCursor : null);
    } finally {
      setIsLoadingMore(false);
    }
  }, [i18n, isLoadingMore, nextCursor, order, paymentAmountSemantic]);

  const items = useMemo(() => {
    const q = searchValue.trim().toLowerCase();
    const filtered =
      q.length === 0
        ? rawItems
        : rawItems.filter((x) => {
            const hay = `${x.title} ${x.detailsTitle ?? ''} ${x.orderNumberText} ${x.dateText}`.toLowerCase();
            return hay.includes(q);
          });

    if (selectedSortId === 'amount-high') {
      return [...filtered].sort((a, b) => Math.abs(b.amountValue ?? 0) - Math.abs(a.amountValue ?? 0));
    }
    if (selectedSortId === 'amount-low') {
      return [...filtered].sort((a, b) => Math.abs(a.amountValue ?? 0) - Math.abs(b.amountValue ?? 0));
    }
    return filtered;
  }, [rawItems, searchValue, selectedSortId]);

  const viewProps = useMemo<PaymentsViewProps>(
    () => ({
      screenBg: theme.colors.paymentsScreenCanvas,
      headerTitle: i18n._(t`Платежи`),
      filterLabel: `${i18n._(t`Сортировать по`)}`,
      filterDescription: selectedSortLabel,
      sortOptions,
      selectedSortId,
      items,
      searchValue,
      searchModalVisible,
      isRefreshing: Boolean(balanceQuery.isRefetching || balanceQuery.isPending),
      isLoadingMore,
      onPressBack,
      onSelectSorting: setSelectedSortId,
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
      onPressItem,
      onPressSearch,
      onLoadMore,
      onPressBack,
      onRefresh,
      searchModalVisible,
      searchValue,
      selectedSortId,
      selectedSortLabel,
      sortOptions,
      theme.colors.paymentsScreenCanvas,
    ]
  );

  return <PaymentsView {...viewProps} />;
});

