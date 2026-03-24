/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { NumericRangeInputs } from './NumericRangeInputs';

const base = {
  minPlaceholder: 'От',
  maxPlaceholder: 'До',
  onSetMin: () => undefined,
  onSetMax: () => undefined,
};

export default {
  Empty: () => (
    <NumericRangeInputs
      {...base}
      minTestID='category-filters-cosmos-num-min'
      maxTestID='category-filters-cosmos-num-max'
      minValue=''
      maxValue=''
    />
  ),
  Filled: () => (
    <NumericRangeInputs
      {...base}
      minTestID='category-filters-cosmos-num-min-filled'
      maxTestID='category-filters-cosmos-num-max-filled'
      minValue='0'
      maxValue='10'
    />
  ),
  MinOnly: () => (
    <NumericRangeInputs
      {...base}
      minTestID='category-filters-cosmos-num-min-only'
      maxTestID='category-filters-cosmos-num-max-only'
      minValue='5000'
      maxValue=''
    />
  ),
  WideRange: () => (
    <NumericRangeInputs
      {...base}
      minTestID='category-filters-cosmos-num-wide-min'
      maxTestID='category-filters-cosmos-num-wide-max'
      minValue='1'
      maxValue='999999'
    />
  ),
  SameBounds: () => (
    <NumericRangeInputs
      {...base}
      minTestID='category-filters-cosmos-num-same-a'
      maxTestID='category-filters-cosmos-num-same-b'
      minValue='42'
      maxValue='42'
    />
  ),
};
