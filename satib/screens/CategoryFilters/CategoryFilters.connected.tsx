import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import { Alert } from 'react-native';
import { useLingui } from '@lingui/react';
import { t } from '@lingui/macro';
import { useSearch } from '@/core/react/contexts/SearchContext';

import type { AppStackParamList } from '@/navigation/types';

import { CategoryFiltersView } from './CategoryFilters.screen';

type Props = NativeStackScreenProps<AppStackParamList, 'CategoryFilters'>;

function toNumber(value: unknown, fallback: number): number {
  const next = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(next) ? next : fallback;
}

function normalizeFilterPayload(payload: Record<string, unknown>, sortLabel: string) {
  const rawPrice = (payload.price as { min?: unknown; max?: unknown } | undefined) ?? {};
  const rawRating = (payload.rating as { from?: unknown; to?: unknown } | undefined) ?? {};

  return {
    query: (payload.category as string | undefined) ?? '',
    categoryPath: (payload.category as string | undefined) ?? '',
    location: (payload.location as string | undefined) ?? '',
    sortLabel,
    emailEnabled: false,
    filters: {
      ...payload,
      price: {
        min: rawPrice.min === null || rawPrice.min === '' ? null : toNumber(rawPrice.min, 0),
        max: rawPrice.max === null || rawPrice.max === '' ? null : toNumber(rawPrice.max, 0),
      },
      rating: {
        from: Math.max(0, Math.min(10, toNumber(rawRating.from, 0))),
        to: Math.max(0, Math.min(10, toNumber(rawRating.to, 10))),
      },
    },
  };
}

export function CategoryFiltersScreen({ navigation }: Props) {
  const { i18n } = useLingui();
  const { actions } = useSearch();

  const vm = useMemo(
    () => ({
      title: i18n._(t`Фильтры`),
      clearLabel: i18n._(t`Очистить`),
      applyLabel: i18n._(t`Показать 2 объявления`),
      categoryLabel: i18n._(t`Категория`),
      locationLabel: i18n._(t`Местоположение`),
      priceLabel: i18n._(t`Цена, сум`),
      conditionLabel: i18n._(t`Состояние`),
      anyConditionLabel: i18n._(t`Любое`),
      newConditionLabel: i18n._(t`Новое`),
      usedConditionLabel: i18n._(t`Б/у`),
      diagonalLabel: i18n._(t`Диагональ экрана`),
      processorManufacturerLabel: i18n._(t`Производитель процессора`),
      processorManufacturerPlaceholder: i18n._(t`Введите название...`),
      processorModelLabel: i18n._(t`Модель процессора`),
      processorModelPlaceholder: i18n._(t`Выберите модели...`),
      ratingLabel: i18n._(t`Рейтинг продавца`),
      ratingFromLabel: i18n._(t`От`),
      ratingToLabel: i18n._(t`До`),
      exchangeLabel: i18n._(t`Товары на обмен`),
      chooseOnYandexMapLabel: i18n._(t`Выбрать точку в Яндекс.Картах`),
      chooseInWebViewMapLabel: i18n._(t`Открыть карту в WebView`),
      byGeolocationLabel: i18n._(t`Определить по геолокации`),
      selectedCategory: i18n._(t`Моноблоки`),
      selectedLocation: i18n._(t`Ташкент, Мирабадский р-н`),
    }),
    [i18n]
  );

  return (
    <CategoryFiltersView
      vm={vm}
      onClose={() => navigation.goBack()}
      onClear={() => undefined}
      onApply={(payload) => {
        const normalized = normalizeFilterPayload(payload, i18n._(t`Фильтры`));
        actions.addSearchQuery(normalized);
        if (__DEV__) {
          Alert.alert(i18n._(t`Результат фильтра`), JSON.stringify(normalized, null, 2));
        }
        navigation.goBack();
      }}
    />
  );
}
