/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { NumericRangeInputs } from './NumericRangeInputs';

export default {
  Empty: () => (
    <NumericRangeInputs
      minTestID='category-filters-cosmos-num-min'
      maxTestID='category-filters-cosmos-num-max'
      minValue=''
      maxValue=''
      minPlaceholder='От'
      maxPlaceholder='До'
      onSetMin={() => undefined}
      onSetMax={() => undefined}
    />
  ),
  Filled: () => (
    <NumericRangeInputs
      minTestID='category-filters-cosmos-num-min-filled'
      maxTestID='category-filters-cosmos-num-max-filled'
      minValue='0'
      maxValue='10'
      minPlaceholder='От'
      maxPlaceholder='До'
      onSetMin={() => undefined}
      onSetMax={() => undefined}
    />
  ),
};
