/* eslint-disable lingui/no-unlocalized-strings */
import React from 'react';
import { render } from '@testing-library/react-native';

jest.mock('expo-symbols', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    SymbolView: () => React.createElement(View),
  };
});

import conditionFixtures from '@/components/Molecules/ConditionSegmentedControl/ConditionSegmentedControl.fixture';
import filterSelectFixtures from '@/components/Molecules/FilterSelectField/FilterSelectField.fixture';
import numericRangeFixtures from '@/components/Molecules/NumericRangeInputs/NumericRangeInputs.fixture';
import priceRangeSliderFixtures from '@/components/Molecules/PriceRangeSlider/PriceRangeSlider.fixture';
import filterAccordionFixtures from '@/components/Organisms/FilterAccordionBlock/FilterAccordionBlock.fixture';
import priceFilterBlockFixtures from '@/components/Organisms/PriceFilterBlock/PriceFilterBlock.fixture';
import processorAccordionFixtures from '@/components/Organisms/ProcessorAccordionBlock/ProcessorAccordionBlock.fixture';
import { CategoryFiltersDynamicFieldRow } from '@/screens/CategoryFilters/CategoryFilters.itemRenderers';

describe('CategoryFilters component fixtures (Cosmos)', () => {
  it('exports non-empty fixture maps', () => {
    expect(Object.keys(filterSelectFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(numericRangeFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(conditionFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(priceRangeSliderFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(priceFilterBlockFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(filterAccordionFixtures).length).toBeGreaterThan(0);
    expect(Object.keys(processorAccordionFixtures).length).toBeGreaterThan(0);
  });

  it('renders FilterSelectField Default', () => {
    const Default = filterSelectFixtures.Default as React.ComponentType;
    const { getByTestId } = render(<Default />);
    expect(getByTestId('category-filters-cosmos-select')).toBeTruthy();
  });

  it('renders NumericRangeInputs Empty', () => {
    const Empty = numericRangeFixtures.Empty as React.ComponentType;
    const { getByTestId } = render(<Empty />);
    expect(getByTestId('category-filters-cosmos-num-min')).toBeTruthy();
    expect(getByTestId('category-filters-cosmos-num-max')).toBeTruthy();
  });

  it('renders ConditionSegmentedControl Any', () => {
    const Any = conditionFixtures.Any as React.ComponentType;
    const { getByTestId } = render(<Any />);
    expect(getByTestId('category-filters-condition-any')).toBeTruthy();
  });

  it('renders PriceRangeSlider MidRange thumbs', () => {
    const MidRange = priceRangeSliderFixtures.MidRange as React.ComponentType;
    const { getByTestId } = render(<MidRange />);
    expect(getByTestId('category-filters-price-thumb-min')).toBeTruthy();
    expect(getByTestId('category-filters-price-thumb-max')).toBeTruthy();
  });

  it('renders PriceFilterBlock EmptyInputs', () => {
    const EmptyInputs = priceFilterBlockFixtures.EmptyInputs as React.ComponentType;
    const { getByText } = render(<EmptyInputs />);
    expect(getByText('Цена, сум')).toBeTruthy();
  });

  it('renders FilterAccordionBlock Collapsed toggle', () => {
    const Collapsed = filterAccordionFixtures.Collapsed as React.ComponentType;
    const { getByTestId } = render(<Collapsed />);
    expect(getByTestId('category-filters-cosmos-accordion-diag-toggle')).toBeTruthy();
  });

  it('renders ProcessorAccordionBlock ExpandedWithSelection checkboxes', () => {
    const ExpandedWithSelection = processorAccordionFixtures.ExpandedWithSelection as React.ComponentType;
    const { getByTestId } = render(<ExpandedWithSelection />);
    expect(getByTestId('category-filters-cosmos-proc-open-exp-checkbox-0')).toBeTruthy();
    expect(getByTestId('category-filters-cosmos-proc-open-exp-checkbox-1')).toBeTruthy();
  });

  it('renders dynamic text field row', () => {
    const onChange = jest.fn();
    const { getByPlaceholderText } = render(
      <CategoryFiltersDynamicFieldRow
        field={{ key: 'model', type: 'text', label: 'Модель' }}
        value='A54'
        onChange={onChange}
      />,
    );

    expect(getByPlaceholderText('Модель')).toBeTruthy();
  });
});
