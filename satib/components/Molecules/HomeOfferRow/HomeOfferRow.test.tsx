import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { HomeOfferRow } from './HomeOfferRow';

import type { HomeSectionItem } from '@/screens/Home/Home.types';

const left: HomeSectionItem = { id: 'L', title: 'Left', subtitle: 'l' };
const right: HomeSectionItem = { id: 'R', title: 'Right', subtitle: 'r' };

describe('HomeOfferRow', () => {
  it('returns null when both slots empty', () => {
    const { queryByTestId } = render(<HomeOfferRow left={null} right={null} onPressItem={() => undefined} />);

    expect(queryByTestId('home-offer-row')).toBeNull();
  });

  it('renders row and cards when both items set', () => {
    const { getByTestId, getByText } = render(
      <HomeOfferRow left={left} right={right} onPressItem={() => undefined} />
    );

    expect(getByTestId('home-offer-row')).toBeTruthy();
    expect(getByTestId('home-offer-card-L')).toBeTruthy();
    expect(getByTestId('home-offer-card-R')).toBeTruthy();
    expect(getByText('Left')).toBeTruthy();
    expect(getByText('Right')).toBeTruthy();
  });

  it('renders only left card when right missing', () => {
    const { getByTestId, queryByTestId } = render(
      <HomeOfferRow left={left} right={null} onPressItem={() => undefined} />
    );

    expect(getByTestId('home-offer-card-L')).toBeTruthy();
    expect(queryByTestId('home-offer-card-R')).toBeNull();
  });

  it('forwards press to onPressItem', () => {
    const onPressItem = jest.fn();
    const { getByTestId } = render(<HomeOfferRow left={left} right={right} onPressItem={onPressItem} />);

    fireEvent.press(getByTestId('home-offer-card-R'));
    expect(onPressItem).toHaveBeenCalledWith(right);
  });
});
