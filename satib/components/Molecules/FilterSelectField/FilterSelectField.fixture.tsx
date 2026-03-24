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
};
