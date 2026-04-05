/* eslint-disable lingui/no-unlocalized-strings */
import React, { createRef } from 'react';
import { fireEvent } from '@testing-library/react-native';
import { FlatList } from 'react-native';

import type { ListingWizardStepIndex } from '@/features/listing-wizard';
import { renderWithRestyle } from '@/test-utils/renderWithRestyle';

import { CreateListingView } from './CreateListing.screen';
import type { CreateListingViewProps } from './CreateListing.types';

function buildSteps(): CreateListingViewProps['steps'] {
  return [0, 1, 2, 3, 4, 5, 6].map((i) => ({
    index: i as ListingWizardStepIndex,
    title: `Step title ${i}`,
    testID: `listing-wizard-step-${i}`,
  }));
}

function setup(override: Partial<CreateListingViewProps> = {}) {
  const props: CreateListingViewProps = {
    headerTitle: 'Header A',
    pageWidth: 400,
    stepIndex: 0,
    flatListRef: createRef<FlatList<ListingWizardStepIndex>>(),
    steps: buildSteps(),
    onViewableItemsChanged: jest.fn(),
    onScrollToIndexFailed: jest.fn(),
    onPressHeaderBack: jest.fn(),
    primaryCtaLabel: 'Next',
    secondaryCtaLabel: 'Back',
    showSecondaryCta: false,
    onPressPrimaryCta: jest.fn(),
    onPressSecondaryCta: jest.fn(),
    ...override,
  };
  const utils = renderWithRestyle(<CreateListingView {...props} />);
  return { ...utils, props };
}

describe('CreateListingView', () => {
  it('renders header title and first step placeholder', () => {
    const { getByTestId, getByText } = setup();
    expect(getByTestId('listing-wizard-header-title')).toHaveTextContent('Header A');
    expect(getByTestId('listing-wizard-step-0')).toBeTruthy();
    expect(getByText('Step title 0')).toBeTruthy();
  });

  it('omits secondary CTA when showSecondaryCta is false', () => {
    const { queryByTestId } = setup({ showSecondaryCta: false });
    expect(queryByTestId('listing-wizard-cta-back')).toBeNull();
  });

  it('renders secondary CTA when showSecondaryCta is true', () => {
    const { getByTestId } = setup({ showSecondaryCta: true, stepIndex: 1 });
    expect(getByTestId('listing-wizard-cta-back')).toBeTruthy();
  });

  it('uses next vs publish testID by stepIndex', () => {
    const { getByTestId, queryByTestId, rerender, props } = setup({ stepIndex: 2 });
    expect(getByTestId('listing-wizard-cta-next')).toBeTruthy();
    expect(queryByTestId('listing-wizard-cta-publish')).toBeNull();

    rerender(<CreateListingView {...props} stepIndex={6} />);
    expect(getByTestId('listing-wizard-cta-publish')).toBeTruthy();
    expect(queryByTestId('listing-wizard-cta-next')).toBeNull();
  });

  it('invokes header back and footer handlers', () => {
    const onPressHeaderBack = jest.fn();
    const onPressPrimaryCta = jest.fn();
    const onPressSecondaryCta = jest.fn();
    const { getByTestId } = setup({
      showSecondaryCta: true,
      stepIndex: 1,
      onPressHeaderBack,
      onPressPrimaryCta,
      onPressSecondaryCta,
    });
    fireEvent.press(getByTestId('listing-wizard-header-back'));
    fireEvent.press(getByTestId('listing-wizard-cta-back'));
    fireEvent.press(getByTestId('listing-wizard-cta-next'));
    expect(onPressHeaderBack).toHaveBeenCalledTimes(1);
    expect(onPressSecondaryCta).toHaveBeenCalledTimes(1);
    expect(onPressPrimaryCta).toHaveBeenCalledTimes(1);
  });

  it('pager FlatList has seven steps, horizontal paging, initial index 0', () => {
    const { UNSAFE_getByType } = setup();
    const list = UNSAFE_getByType(FlatList);
    expect(list.props.data).toEqual([0, 1, 2, 3, 4, 5, 6]);
    expect(list.props.initialScrollIndex).toBe(0);
    expect(list.props.pagingEnabled).toBe(true);
    expect(list.props.horizontal).toBe(true);
  });

  it('omits getItemLayout when pageWidth is 0', () => {
    const { UNSAFE_getByType } = setup({ pageWidth: 0 });
    const list = UNSAFE_getByType(FlatList);
    expect(list.props.getItemLayout).toBeUndefined();
  });
});
