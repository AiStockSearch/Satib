import React, { memo, useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import { t } from '@lingui/macro';
import { useLingui } from '@lingui/react';

import type { SortSelectOption } from '@/components/Molecules/SortSelectWithSearch';
import { useColorScheme } from '@/components/useColorScheme';

import { PaymentsView } from './Payments.screen';
import type { PaymentItemModel, PaymentsViewProps } from './Payments.types';

const paymentsMock: PaymentItemModel[] = [
  {
    id: '1',
    title: '7 дней продвижения/\nвыделение цветом/Reels',
    amountText: '-2 100 сум',
    amountColor: 'rgb(180,107,120)',
    balanceText: '210,56 сум',
    detailsTitle: 'Ноутбук Apple MacBook Air 13 Spa...',
    detailsTitleColor: 'rgb(118,164,200)',
    validUntilText: 'Действует до 23:59 25.04.2025',
    orderNumberText: '№ 120122246',
    dateText: '18.04.2025',
  },
  {
    id: '2',
    title: 'Пополнение счёта',
    amountText: '2 100 сум',
    amountColor: 'rgb(144,205,168)',
    balanceText: '2 210,56 сум',
    orderNumberText: '№ 120122246',
    dateText: '18.04.2025',
  },
  {
    id: '3',
    title: '7 дней продвижения/\nвыделение цветом/Reels',
    amountText: '-2 100 сум',
    amountColor: 'rgb(180,107,120)',
    balanceText: '210,56 сум',
    detailsTitle: 'Ноутбук Apple MacBook Air 13 Spa...',
    detailsTitleColor: 'rgb(118,164,200)',
    validUntilText: 'Действует до 23:59 25.04.2025',
    orderNumberText: '№ 120122246',
    dateText: '18.04.2025',
  },
  {
    id: '4',
    title: 'Пополнение счёта',
    amountText: '2 100 сум',
    amountColor: 'rgb(144,205,168)',
    balanceText: '2 210,56 сум',
    orderNumberText: '№ 120122246',
    dateText: '18.04.2025',
  },
  {
    id: '5',
    title: '7 дней продвижения/\nвыделение цветом/Reels',
    amountText: '-2 100 сум',
    amountColor: 'rgb(180,107,120)',
    balanceText: '210,56 сум',
    detailsTitle: 'Ноутбук Apple MacBook Air 13 Spa...',
    detailsTitleColor: 'rgb(118,164,200)',
    validUntilText: 'Действует до 23:59 25.04.2025',
    orderNumberText: '№ 120122246',
    dateText: '18.04.2025',
  },
  {
    id: '6',
    title: 'Пополнение счёта',
    amountText: '2 100 сум',
    amountColor: 'rgb(144,205,168)',
    balanceText: '2 210,56 сум',
    orderNumberText: '№ 120122246',
    dateText: '18.04.2025',
  },
];

export const PaymentsScreen = memo(function PaymentsScreen() {
  const { i18n } = useLingui();
  const scheme = useColorScheme();
  const navigation = useNavigation();
  const [selectedSortId, setSelectedSortId] = useState('new');
  const sortOptions = useMemo<SortSelectOption[]>(
    () => [
      { id: 'new', label: i18n._(t`Новые`) },
      { id: 'old', label: i18n._(t`Старые`) },
      { id: 'positive', label: i18n._(t`Положительные`) },
      { id: 'negative', label: i18n._(t`Отрицательные`) },
      { id: 'with-photo', label: i18n._(t`С фото`) },
    ],
    [i18n]
  );


  const selectedSortLabel = useMemo(() => {
    if (selectedSortId === 'old') return i18n._(t`Старые`);
    if (selectedSortId === 'positive') return i18n._(t`Положительные`);
    if (selectedSortId === 'negative') return i18n._(t`Отрицательные`);
    if (selectedSortId === 'with-photo') return i18n._(t`С фото`);
    return i18n._(t`Новые`);
  }, [i18n, selectedSortId]);

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('Profile' as never);
  }, [navigation]);

  const viewProps = useMemo<PaymentsViewProps>(
    () => ({
      screenBg: scheme === 'dark' ? 'hsla(0, 0%, 100%, 0.03)' : 'rgb(243,244,246)',
      headerTitle: i18n._(t`Платежи`),
      filterLabel: `${i18n._(t`Сортировать по`)}`,
      filterDescription: selectedSortLabel,
      sortOptions,
      selectedSortId,
      items: paymentsMock,
      onPressBack,
      onSelectSorting: setSelectedSortId,
      onPressSearch: () => undefined,
    }),
    [i18n, onPressBack, scheme, selectedSortId, selectedSortLabel, sortOptions]
  );

  return <PaymentsView {...viewProps} />;
});

