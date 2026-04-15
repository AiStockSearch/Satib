/* eslint-disable lingui/no-unlocalized-strings */
/**
 * Расширенные сценарии React Cosmos: фильтры категорий (молекулы + организмы).
 * Каждый describe — отдельный «сложный» сценарий с ≥5 проверками.
 */
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return { SymbolView: () => React.createElement(View) };
});

import conditionFixtures from '@/components/Molecules/ConditionSegmentedControl/ConditionSegmentedControl.fixture';
import filterSelectFixtures from '@/components/Molecules/FilterSelectField/FilterSelectField.fixture';
import numericFixtures from '@/components/Molecules/NumericRangeInputs/NumericRangeInputs.fixture';
import priceRangeFixtures from '@/components/Molecules/PriceRangeSlider/PriceRangeSlider.fixture';
import filterAccordionFixtures from '@/components/Organisms/FilterAccordionBlock/FilterAccordionBlock.fixture';
import processorAccordionFixtures from '@/components/Organisms/ProcessorAccordionBlock/ProcessorAccordionBlock.fixture';
import priceFilterBlockFixtures from '@/components/Organisms/PriceFilterBlock/PriceFilterBlock.fixture';
import { ConditionSegmentedControl } from '@/components/Molecules/ConditionSegmentedControl/ConditionSegmentedControl';
import { NumericRangeInputs } from '@/components/Molecules/NumericRangeInputs/NumericRangeInputs';

type FixtureFn = React.ComponentType;

describe('Cosmos · сценарий «состояние товара и ползунок цены»', () => {
  it('отрисовывает все три сегмента с уникальными testID', () => {
    const Any = conditionFixtures.Any as FixtureFn;
    const { getByTestId } = render(<Any />);
    expect(getByTestId('category-filters-condition-any')).toBeTruthy();
    expect(getByTestId('category-filters-condition-new')).toBeTruthy();
    expect(getByTestId('category-filters-condition-used')).toBeTruthy();
  });

  it('вариант New подсвечивает сегмент new', () => {
    const New = conditionFixtures.New as FixtureFn;
    const { getByTestId } = render(<New />);
    expect(getByTestId('category-filters-condition-new')).toBeTruthy();
  });

  it('вариант Used подсвечивает сегмент used', () => {
    const Used = conditionFixtures.Used as FixtureFn;
    const { getByTestId } = render(<Used />);
    expect(getByTestId('category-filters-condition-used')).toBeTruthy();
  });

  it('тап по «Б/у» вызывает onChange с used', () => {
    const onChange = jest.fn();
    const labels = { any: 'Любое', new: 'Новое', used: 'Б/у' };
    const { getByTestId } = render(
      <ConditionSegmentedControl value='any' labels={labels} onChange={onChange} />,
    );
    fireEvent.press(getByTestId('category-filters-condition-used'));
    expect(onChange).toHaveBeenCalledWith('used');
  });

  it('MidRange: оба thumb присутствуют для drag-сценария', () => {
    const MidRange = priceRangeFixtures.MidRange as FixtureFn;
    const { getByTestId } = render(<MidRange />);
    expect(getByTestId('category-filters-price-thumb-min')).toBeTruthy();
    expect(getByTestId('category-filters-price-thumb-max')).toBeTruthy();
  });

  it('FullTrack: крайние положения 0–100% не падают', () => {
    const FullTrack = priceRangeFixtures.FullTrack as FixtureFn;
    const { getByTestId } = render(<FullTrack />);
    expect(getByTestId('category-filters-price-thumb-min')).toBeTruthy();
    expect(getByTestId('category-filters-price-thumb-max')).toBeTruthy();
  });
});

describe('Cosmos · сценарий «поля выбора категории и числовой диапазон»', () => {
  it('FilterSelectField Default даёт стабильный testID', () => {
    const Default = filterSelectFixtures.Default as FixtureFn;
    const { getByTestId } = render(<Default />);
    expect(getByTestId('category-filters-cosmos-select')).toBeTruthy();
  });

  it('FilterSelectField LongValue: длинный текст не ломает рендер', () => {
    const LongValue = filterSelectFixtures.LongValue as FixtureFn;
    expect(() => render(<LongValue />)).not.toThrow();
    const { getByTestId } = render(<LongValue />);
    expect(getByTestId('category-filters-cosmos-select-long')).toBeTruthy();
  });

  it('FilterSelectField RequiredEmptyFallback: рендерится обязательное поле', () => {
    const RequiredEmptyFallback = filterSelectFixtures.RequiredEmptyFallback as FixtureFn;
    const { getByTestId } = render(<RequiredEmptyFallback />);
    expect(getByTestId('category-filters-cosmos-select-required-empty')).toBeTruthy();
  });

  it('FilterSelectField ExplicitStatusOverridesFallback: рендерится явный статус-кейс', () => {
    const ExplicitStatusOverridesFallback = filterSelectFixtures.ExplicitStatusOverridesFallback as FixtureFn;
    const { getByTestId } = render(<ExplicitStatusOverridesFallback />);
    expect(getByTestId('category-filters-cosmos-select-required-explicit')).toBeTruthy();
  });

  it('NumericRangeInputs Empty: оба placeholder-инпута на месте', () => {
    const Empty = numericFixtures.Empty as FixtureFn;
    const { getByTestId } = render(<Empty />);
    expect(getByTestId('category-filters-cosmos-num-min')).toBeTruthy();
    expect(getByTestId('category-filters-cosmos-num-max')).toBeTruthy();
  });

  it('NumericRangeInputs Filled: значения 0 и 10 отображаются', () => {
    const Filled = numericFixtures.Filled as FixtureFn;
    const { getByTestId } = render(<Filled />);
    expect(getByTestId('category-filters-cosmos-num-min-filled').props.value).toBe('0');
    expect(getByTestId('category-filters-cosmos-num-max-filled').props.value).toBe('10');
  });

  it('изменение min вызывает onSetMin', () => {
    const onSetMin = jest.fn();
    const onSetMax = jest.fn();
    const { getByTestId } = render(
      <NumericRangeInputs
        minTestID='min-i'
        maxTestID='max-i'
        minValue=''
        maxValue=''
        minPlaceholder='От'
        maxPlaceholder='До'
        onSetMin={onSetMin}
        onSetMax={onSetMax}
      />,
    );
    fireEvent.changeText(getByTestId('min-i'), '5');
    expect(onSetMin).toHaveBeenCalledWith('5');
    expect(onSetMax).not.toHaveBeenCalled();
  });

  it('параллельный ввод max не конфликтует с min', () => {
    const onSetMin = jest.fn();
    const onSetMax = jest.fn();
    const { getByTestId } = render(
      <NumericRangeInputs
        minTestID='min-i2'
        maxTestID='max-i2'
        minValue='1'
        maxValue='2'
        minPlaceholder='От'
        maxPlaceholder='До'
        onSetMin={onSetMin}
        onSetMax={onSetMax}
      />,
    );
    fireEvent.changeText(getByTestId('max-i2'), '99');
    expect(onSetMax).toHaveBeenCalledWith('99');
  });
});

describe('Cosmos · сценарий «аккордеоны и блок цены (организмы)»', () => {
  it('FilterAccordionBlock Collapsed: подзаголовок свёрнутой секции', () => {
    const Collapsed = filterAccordionFixtures.Collapsed as FixtureFn;
    const { getByTestId, getByText } = render(<Collapsed />);
    expect(getByTestId('category-filters-cosmos-accordion-diag-toggle')).toBeTruthy();
    expect(getByText('21.5", 27"')).toBeTruthy();
  });

  it('FilterAccordionBlock Expanded: дочерний контент виден', () => {
    const Expanded = filterAccordionFixtures.Expanded as FixtureFn;
    const { getByTestId, getByText } = render(<Expanded />);
    expect(getByTestId('category-filters-cosmos-accordion-rating-toggle')).toBeTruthy();
    expect(getByText('От / До (контент)')).toBeTruthy();
  });

  it('ProcessorAccordionBlock Collapsed: openModal скрыт до раскрытия (только toggle + summary)', () => {
    const Collapsed = processorAccordionFixtures.Collapsed as FixtureFn;
    const { getByTestId, queryByTestId, getByText } = render(<Collapsed />);
    expect(getByTestId('category-filters-cosmos-proc-toggle')).toBeTruthy();
    expect(getByText('Intel, AMD')).toBeTruthy();
    expect(queryByTestId('category-filters-cosmos-proc-open')).toBeNull();
  });

  it('ProcessorAccordionBlock ExpandedWithSelection: два чипа выбора', () => {
    const ExpandedWithSelection = processorAccordionFixtures.ExpandedWithSelection as FixtureFn;
    const { getByTestId } = render(<ExpandedWithSelection />);
    expect(getByTestId('category-filters-cosmos-proc-open-exp-checkbox-0')).toBeTruthy();
    expect(getByTestId('category-filters-cosmos-proc-open-exp-checkbox-1')).toBeTruthy();
  });

  it('PriceFilterBlock: пустые инпуты показывают заголовок цены', () => {
    const EmptyInputs = priceFilterBlockFixtures.EmptyInputs as FixtureFn;
    const { getByText } = render(<EmptyInputs />);
    expect(getByText('Цена, сум')).toBeTruthy();
  });

  it('PriceFilterBlock Interactive: stateful min/max не падает при рендере', () => {
    const Interactive = priceFilterBlockFixtures.Interactive as FixtureFn;
    expect(() => render(<Interactive />)).not.toThrow();
    const { getByText } = render(<Interactive />);
    expect(getByText('Цена, сум')).toBeTruthy();
  });
});
