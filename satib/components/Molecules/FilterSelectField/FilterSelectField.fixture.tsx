/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { View } from 'react-native';
import { FilterSelectField } from './FilterSelectField';

export default {
  Default: () => (
    <FilterSelectField
      label='Категория'
      value='Моноблоки'
      testID='category-filters-cosmos-select'
      onPress={() => undefined}
    />
  ),
  LongValue: () => (
    <View style={{ paddingHorizontal: 16 }}>
      <FilterSelectField
        label='Местоположение'
        value='Ташкент, Мирабадский р-н, длинное значение'
        testID='category-filters-cosmos-select-long'
        onPress={() => undefined}
      />
    </View>
  ),
  ShortValue: () => (
    <FilterSelectField label='Бренд' value='Apple' testID='category-filters-cosmos-select-brand' onPress={() => undefined} />
  ),
  LocationCity: () => (
    <FilterSelectField
      label='Город'
      value='Самарканд'
      testID='category-filters-cosmos-select-city'
      onPress={() => undefined}
    />
  ),
  PriceBucket: () => (
    <FilterSelectField
      label='Ценовой диапазон'
      value='100 000 — 500 000'
      testID='category-filters-cosmos-select-price'
      onPress={() => undefined}
    />
  ),
  RequiredEmptyFallback: () => (
    <FilterSelectField
      label='Категория *'
      value=''
      testID='category-filters-cosmos-select-required-empty'
      onPress={() => undefined}
    />
  ),
  ExplicitStatusOverridesFallback: () => (
    <FilterSelectField
      label='Категория *'
      value=''
      status='success'
      errorText='Выбрано корректно'
      testID='category-filters-cosmos-select-required-explicit'
      onPress={() => undefined}
    />
  ),
};
